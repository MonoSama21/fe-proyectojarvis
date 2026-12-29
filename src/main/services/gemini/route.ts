import type { IncomingMessage, ServerResponse } from 'node:http'
import { readFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parse } from 'dotenv'

type Message = { role: 'user' | 'model', text: string }
type Request = IncomingMessage & { body?: unknown }
type Settings = { key?: string, model?: string }
type JsonResponse = { text: string } | { error: string }

const DEFAULT_MODEL = 'gemini-3.5-flash-lite'

function sendJson(res: ServerResponse, status: number, data: JsonResponse) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  })
  res.end(JSON.stringify(data))
}

async function readMessages(req: Request): Promise<Message[]> {
  let body = req.body
  if (body === undefined) {
    const chunks = []
    let size = 0
    for await (const chunk of req) {
      size += chunk.length
      if (size > 256_000) throw new Error()
      chunks.push(chunk)
    }
    body = JSON.parse(Buffer.concat(chunks).toString())
  }
  const messages = (body as { messages?: Message[] } | null)?.messages
  const invalidMessage = (message: Message, index: number) => {
    const expectedRole = index % 2 ? 'model' : 'user'
    const maxLength = index % 2 ? 16000 : 4000
    return message?.role !== expectedRole ||
      typeof message.text !== 'string' ||
      !message.text.trim() ||
      message.text.length > maxLength
  }

  if (!Array.isArray(messages) || messages.length > 21 ||
      messages.length % 2 !== 1 || messages.some(invalidMessage)) {
    throw new Error()
  }
  return messages
}

function localSettings(key?: string): Settings {
  let local: Record<string, string> = {}
  try {
    local = parse(readFileSync('.env'))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }

  return {
    key: local.GEMINI_API_KEY?.trim() || key?.trim(),
    model: local.GEMINI_MODEL?.trim() || process.env.GEMINI_MODEL?.trim()
  }
}

export async function handleChat(req: Request, res: ServerResponse, key?: string) {
  return respond(req, res, localSettings(key))
}

async function sendGeminiError(res: ServerResponse, response: Response) {
  if (response.status === 429) {
    return sendJson(res, 429, { error: 'Gemini alcanzó su límite de uso. Inténtalo más tarde.' })
  }
  if (![400, 401, 403, 404].includes(response.status)) {
    return sendJson(res, 502, { error: 'Gemini no está disponible en este momento.' })
  }

  const data = await response.json().catch(() => null)
  const reason = data?.error?.details?.find((detail: { reason?: string }) => detail.reason)?.reason
  const message = data?.error?.message || ''
  if (reason === 'API_KEY_INVALID' || /api key (not valid|expired|invalid)/i.test(message)) {
    return sendJson(res, 502, { error: 'Gemini indica que la clave del servidor es inválida o ha caducado.' })
  }
  if (/leaked/i.test(message))
    return sendJson(res, 502, { error: 'Google bloqueó la clave por exposición. Genera otra en Google AI Studio.' })
  if (/location/i.test(message))
    return sendJson(res, 502, { error: 'Gemini no está disponible en la región del servidor.' })
  if (response.status === 404)
    return sendJson(res, 502, { error: 'Gemini no encuentra el modelo solicitado.' })

  const code = /^[A-Z_]{2,64}$/.test(reason || '') ? ` (${reason})` : ''
  return sendJson(res, 502, { error: `Gemini rechazó la solicitud con HTTP ${response.status}${code}.` })
}

async function synthesize(res: ServerResponse, key: string, text: string) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 45000)
  const cancel = () => controller.abort()
  res.once('close', cancel)
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      signal: controller.signal,
      body: JSON.stringify({
        model: 'gemini-3.8-flash-lite-tts',
        store: false,
        input: [{ type: 'user_input', content: [{
          type: 'text', text,
          annotations: [{
            type: 'speech_metadata',
            style: 'Asistente tecnológico de voz masculina grave y serena. Español latino neutro, dicción precisa, ritmo natural, pausas breves y discreta ironía. Lee únicamente el texto proporcionado.'
          }]
        }] }],
        response_format: { type: 'audio', mime_type: 'audio/wav' },
        generation_config: { speech_config: [{ voice: 'Charon' }] }
      })
    })
    if (!response.ok) return await sendGeminiError(res, response)
    const data = await response.json()
    const parts: Buffer[] = []
    for (const step of data.steps ?? []) {
      if (step.type !== 'model_output') continue
      for (const part of step.content ?? []) {
        if (part.type === 'audio' && part.data) parts.push(Buffer.from(part.data, 'base64'))
      }
    }
    const audio = Buffer.concat(parts)
    if (audio.toString('ascii', 0, 4) !== 'RIFF' || audio.length <= 44)
      return sendJson(res, 502, { error: 'Gemini no devolvió audio válido.' })
    res.writeHead(200, { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' })
    res.end(audio)
  } catch {
    if (!res.destroyed) sendJson(res, 502, { error: 'No se pudo generar la voz de Zentra.' })
  } finally {
    clearTimeout(timer)
    res.off('close', cancel)
  }
}

async function respond(req: Request, res: ServerResponse, { key, model }: Settings) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return sendJson(res, 405, { error: 'Usa POST para enviar mensajes.' })
  }
  if (req.headers['content-type']?.split(';')[0] !== 'application/json')
    return sendJson(res, 415, { error: 'Se requiere JSON.' })
  if (!key) return sendJson(res, 503, { error: 'Falta configurar GEMINI_API_KEY en el servidor.' })

  let messages
  try {
    messages = await readMessages(req)
  } catch {
    return sendJson(res, 400, { error: 'La conversación enviada no es válida.' })
  }

  if (new URL(req.url || '/', 'http://localhost').searchParams.get('voice') === '1') {
    if (messages.length !== 1 || messages[0].text.length > 650)
      return sendJson(res, 400, { error: 'Fragmento de voz inválido.' })
    return synthesize(res, key, messages[0].text)
  }

  let systemInstruction: string
  try {
    systemInstruction = await readFile(
      join(process.cwd(), 'src', 'main', 'services', 'gemini', 'system-instruction.md'),
      'utf8'
    )
  } catch (error) {
    console.error('No se pudo leer la instrucción de Gemini:', error)
    return sendJson(res, 500, { error: 'No se pudo cargar la configuración del asistente.' })
  }

  const timeout = AbortSignal.timeout(45000)
  const selectedModel = model?.trim() || DEFAULT_MODEL
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      signal: timeout,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: messages.map(({ role, text }) => ({ role, parts: [{ text }] })),
        generationConfig: { maxOutputTokens: 2048 }
      })
    })
    if (!response.ok) return await sendGeminiError(res, response)

    const data = await response.json()
    const text = data.candidates?.[0]?.content?.parts
      ?.filter((part: { thought?: boolean }) => !part.thought)
      .map((part: { text?: string }) => part.text).join('').trim()
    if (!text) return sendJson(res, 422, { error: 'Gemini no generó una respuesta. Prueba con otra pregunta.' })
    sendJson(res, 200, { text })
  } catch {
    sendJson(res, timeout.aborted ? 504 : 502, {
      error: timeout.aborted ? 'Gemini tardó demasiado en responder.' : 'No se pudo conectar con Gemini.'
    })
  }
}

export default async function handler(req: Request, res: ServerResponse) {
  await respond(req, res, {
    key: process.env.GEMINI_API_KEY?.trim(),
    model: process.env.GEMINI_MODEL
  })
}
