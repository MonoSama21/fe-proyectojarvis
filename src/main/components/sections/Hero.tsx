import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Code2, Lightbulb, Mic, MicOff, PenLine, Plus, RotateCcw, Square, Volume2 } from 'lucide-react'
import '../../styles/Chat.css'

type Message = { role: 'user' | 'model', text: string }

type RecognitionEvent = {
  resultIndex: number
  results: ArrayLike<{ isFinal: boolean, [index: number]: { transcript: string } }>
}

type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: RecognitionEvent) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  abort: () => void
}

type VoiceWindow = Window & {
  SpeechRecognition?: new () => Recognition
  webkitSpeechRecognition?: new () => Recognition
}

const prompts = [
  { icon: Lightbulb, label: 'Explorar ideas', text: 'Dame cinco ideas de proyectos para aprender inteligencia artificial.' },
  { icon: Code2, label: 'Programar', text: 'Explícame cómo crear una API en Node.js con un ejemplo sencillo.' },
  { icon: PenLine, label: 'Redactar', text: 'Ayúdame a redactar un correo profesional. Pregúntame primero por el contexto.' }
]

function Orb() {
  return (
    <svg aria-hidden="true" className="jarvis-orb" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="plasma" x2="1" y2="1">
          <stop stopColor="#bffaff" /><stop offset=".45" stopColor="#2fe2ff" />
          <stop offset="1" stopColor="#5362ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#plasma)" strokeWidth=".85">
        {Array.from({ length: 42 }, (_, i) =>
          <ellipse key={i} cx="80" cy="80" rx={34 + 10 * Math.sin(i * Math.PI / 14)} ry="67"
            transform={`rotate(${i * 180 / 42} 80 80)`} />)}
      </g>
    </svg>
  )
}

export const Hero = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [listening, setListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const [speakingMessage, setSpeakingMessage] = useState<number | null>(null)
  const pending = useRef<AbortController | null>(null)
  const recognition = useRef<Recognition | null>(null)
  const voiceEnabledRef = useRef(false)
  const speechId = useRef(0)
  const audioContext = useRef<AudioContext | null>(null)
  const voiceRequest = useRef<AbortController | null>(null)
  const audioSource = useRef<AudioBufferSourceNode | null>(null)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const speechTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const feed = useRef<HTMLDivElement>(null)

  useEffect(() => () => {
    pending.current?.abort()
    const active = recognition.current
    recognition.current = null
    active?.abort()
    voiceEnabledRef.current = false
    speechId.current++
    voiceRequest.current?.abort()
    audioSource.current?.stop()
    void audioContext.current?.close()
    audioContext.current = null
    if (speechTimer.current) clearTimeout(speechTimer.current)
    if (utteranceRef.current) window.speechSynthesis?.cancel()
    utteranceRef.current = null
  }, [])
  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight
  }, [messages, busy, error])
  useEffect(() => {
    const field = input.current
    if (field) {
      field.style.height = 'auto'
      field.style.height = field.scrollHeight + 'px'
    }
  }, [draft])

  function stopListening() {
    const active = recognition.current
    recognition.current = null
    active?.abort()
    setListening(false)
  }

  function disableVoice() {
    voiceEnabledRef.current = false
    setVoiceEnabled(false)
    stopListening()
    stopSpeaking()
    setVoiceError('')
  }

  function clearSpeechTimer() {
    if (speechTimer.current) {
      clearTimeout(speechTimer.current)
      speechTimer.current = null
    }
  }

  function stopSpeaking() {
    speechId.current++
    voiceRequest.current?.abort()
    voiceRequest.current = null
    audioSource.current?.stop()
    audioSource.current = null
    clearSpeechTimer()
    if (utteranceRef.current) window.speechSynthesis?.cancel()
    utteranceRef.current = null
    setSpeakingMessage(null)
  }

  function prepareAudio() {
    if (!window.AudioContext) return null
    const context = audioContext.current ??= new AudioContext()
    if (context.state === 'suspended') void context.resume().catch(() => {})
    return context
  }

  async function speak(text: string, messageIndex: number) {
    stopSpeaking()
    setVoiceError('')
    setSpeakingMessage(messageIndex)
    const controller = new AbortController()
    voiceRequest.current = controller
    const { signal } = controller
    const chunks = text.match(/[\s\S]{1,600}(?:\s|$)|\S{1,600}/g) ?? [text]
    let index = 0
    try {
      const context = prepareAudio()
      if (!context) throw new Error()
      const load = async (chunk: string) => {
        const response = await fetch('/api/gemini?voice=1', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [{ role: 'user', text: chunk }] }),
          signal
        })
        if (!response.ok) throw new Error()
        return context.decodeAudioData(await response.arrayBuffer())
      }
      let upcoming = load(chunks[0]).catch(() => null)
      for (; index < chunks.length; index++) {
        const buffer = await upcoming
        if (signal.aborted) return
        if (!buffer || context.state !== 'running') throw new Error()
        const source = context.createBufferSource()
        source.buffer = buffer
        source.connect(context.destination)
        audioSource.current = source
        const ended = new Promise<void>(resolve => { source.onended = () => resolve() })
        source.start()
        // Prepara el siguiente fragmento mientras se escucha el actual.
        if (index + 1 < chunks.length) upcoming = load(chunks[index + 1]).catch(() => null)
        await ended
        if (signal.aborted) return
        audioSource.current = null
      }
      voiceRequest.current = null
      setSpeakingMessage(null)
    } catch {
      if (signal.aborted) return
      stopSpeaking()
      speakLocally(chunks.slice(index).join(''), messageIndex)
    }
  }

  function speakLocally(text: string, messageIndex: number) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      setVoiceError('Tu navegador no admite la reproducción de voz.')
      return
    }

    stopSpeaking()
    setVoiceError('Gemini TTS no está disponible. Se usará la voz del navegador.')
    const currentId = speechId.current
    const chunks = text.match(new RegExp(String.raw`.{1,150}(?:\s|$)|\S{1,150}`, 'gu')) || []
    let index = 0
    setSpeakingMessage(messageIndex)

    function playNext(useDefaultVoice = false) {
      if (speechId.current !== currentId) return
      if (index >= chunks.length) {
        utteranceRef.current = null
        setSpeakingMessage(null)
        return
      }

      try {
        const utterance = new SpeechSynthesisUtterance(chunks[index++])
        const language = navigator.language.startsWith('es') ? navigator.language : 'es-ES'
        const voices = window.speechSynthesis.getVoices()
        const voice = voices.find(item => item.lang.toLowerCase() === language.toLowerCase()) ||
          voices.find(item => item.lang.toLowerCase().startsWith('es'))
        if (voice && !useDefaultVoice) utterance.voice = voice
        utterance.lang = utterance.voice?.lang || language
        utteranceRef.current = utterance
        let started = false
        utterance.onstart = () => {
          if (utteranceRef.current !== utterance) return
          started = true
          clearSpeechTimer()
        }
        utterance.onend = () => {
          if (speechId.current !== currentId || utteranceRef.current !== utterance) return
          clearSpeechTimer()
          playNext(useDefaultVoice)
        }
        const recover = () => {
          if (speechId.current !== currentId || utteranceRef.current !== utterance) return
          clearSpeechTimer()
          utteranceRef.current = null
          window.speechSynthesis.cancel()
          if (!started && !useDefaultVoice) {
            index--
            speechTimer.current = setTimeout(() => playNext(true), 150)
            return
          }
          stopSpeaking()
          setVoiceError('No se pudo reproducir la voz. Revisa los permisos de sonido del navegador.')
        }
        utterance.onerror = recover
        speechTimer.current = setTimeout(recover, 8000)
        window.speechSynthesis.resume()
        window.speechSynthesis.speak(utterance)
      } catch {
        stopSpeaking()
        setVoiceError('No se pudo reproducir la voz. Revisa el sonido del navegador.')
      }
    }

    playNext()
  }

  function startListening() {
    if (recognition.current || pending.current) return false
    const voiceWindow: VoiceWindow = window
    const Recognition = voiceWindow.SpeechRecognition || voiceWindow.webkitSpeechRecognition
    if (!Recognition) {
      setVoiceError('El dictado no está disponible. Puedes escribir y recibir respuestas por voz.')
      return false
    }

    stopSpeaking()
    const active = new Recognition()
    active.lang = navigator.language.startsWith('es') ? navigator.language : 'es-ES'
    active.continuous = false
    active.interimResults = false
    let failed = false
    const parts: string[] = []
    recognition.current = active
    setVoiceError('')
    setListening(true)

    active.onresult = event => {
      if (recognition.current !== active) return
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) parts.push(event.results[i][0].transcript)
      }
    }
    active.onerror = event => {
      if (recognition.current !== active) return
      failed = true
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceError('El micrófono está bloqueado. Puedes escribir y recibir respuestas por voz.')
      } else if (event.error === 'no-speech') {
        setVoiceError('No se detectó voz. Inténtalo de nuevo.')
      } else if (event.error === 'audio-capture') {
        setVoiceError('No se encontró un micrófono disponible.')
      } else {
        setVoiceError('No se pudo reconocer el audio. Comprueba el micrófono y la conexión.')
      }
    }
    active.onend = () => {
      if (recognition.current !== active) return
      recognition.current = null
      setListening(false)
      if (failed) return
      const transcript = parts.join(' ').trim()
      if (!transcript) {
        setVoiceError('No se detectó voz. Inténtalo de nuevo.')
        return
      }
      const text = [draft.trim(), transcript].filter(Boolean).join(' ')
      if (text.length > 4000) {
        setDraft(text)
        setVoiceError('El mensaje supera los 4000 caracteres. Acórtalo antes de enviarlo.')
        return
      }
      void send(text)
    }

    try {
      active.start()
      return true
    } catch {
      recognition.current = null
      setListening(false)
      setVoiceError('No se pudo iniciar el micrófono. Inténtalo de nuevo.')
      return false
    }
  }

  function enableVoice() {
    if (!window.AudioContext && !window.speechSynthesis) {
      setVoiceError('Tu navegador no admite la reproducción de voz.')
      return
    }
    voiceEnabledRef.current = true
    setVoiceEnabled(true)
    stopSpeaking()
    prepareAudio()
    if (!pending.current) startListening()
  }

  function stop() {
    pending.current?.abort()
    pending.current = null
    setBusy(false)
    setError('Respuesta detenida.')
  }

  function reset() {
    stop()
    stopListening()
    stopSpeaking()
    setMessages([])
    setDraft('')
    setError('')
    setVoiceError('')
    input.current?.focus()
  }

  async function send(value: string, retry = false) {
    const text = value.trim()
    if (!text || pending.current) return
    if (recognition.current) stopListening()
    stopSpeaking()
    const history = error ? messages.slice(0, -1) : messages
    const next: Message[] = [...history, { role: 'user', text }]
    const controller = new AbortController()
    pending.current = controller
    setMessages(next)
    setBusy(true)
    if (!retry) setDraft('')
    setError('')
    input.current?.focus()
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-21) }),
        signal: controller.signal
      })
      const data = await response.json()
      if (controller.signal.aborted) return
      if (!response.ok || !data.text) {
        setError(data.error || 'No recibí una respuesta válida.')
        return
      }
      setMessages([...next, { role: 'model', text: data.text }])
      if (voiceEnabledRef.current) speak(data.text, next.length)
    } catch {
      if (!controller.signal.aborted) setError('No se pudo contactar con el servidor. Comprueba tu conexión.')
    } finally {
      if (pending.current === controller) {
        pending.current = null
        setBusy(false)
      }
    }
  }

  return (
    <main className="jarvis">
      <header className="jarvis-bar">
        <Orb /><strong>JARVIS</strong>
        <button onClick={reset}><Plus size={17} />Nuevo chat</button>
      </header>

      <div ref={feed} className="jarvis-feed">
        {!messages.length ? (
          <section className="jarvis-intro">
            <Orb />
            <h1>¿En qué puedo ayudarte?</h1>
            <p>Soy JARVIS, tu asistente con Gemini.</p>
            <div className="jarvis-prompts">
              {prompts.map(({ icon: Icon, label, text }) => (
                <button key={label} disabled={listening} onClick={() => { setDraft(text); input.current?.focus() }}>
                  <Icon size={20} />{label}<ArrowUpRight size={15} />
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="jarvis-thread" role="log" aria-label="Conversación">
            {messages.map(({ role, text }, index) => (
              <article key={index} className={role} aria-label={role === 'user' ? 'Tú' : 'JARVIS'}>
                {role === 'model' && <strong><Orb />JARVIS</strong>}
                {text}
                {role === 'model' && (!voiceEnabled || speakingMessage === index) && (
                  <button className="jarvis-play" type="button" onClick={() => {
                    if (speakingMessage === index) {
                      stopSpeaking()
                    } else {
                      stopListening()
                      speak(text, index)
                    }
                  }} aria-label={`${speakingMessage === index ? 'Detener audio' : 'Escuchar respuesta'} ${index + 1}`}>
                    {speakingMessage === index ? <Square size={14} /> : <Volume2 size={15} />}
                    {speakingMessage === index ? 'Detener audio' : 'Escuchar'}
                  </button>
                )}
              </article>
            ))}
            {busy && <div className="jarvis-thinking"><Orb />Pensando…</div>}
            {error && <div className="jarvis-error" role="alert">{error}
              <button onClick={() => send(messages[messages.length - 1].text, true)}><RotateCcw size={14} />Reintentar</button>
            </div>}
          </section>
        )}
      </div>

      <div className="jarvis-bottom">
        <form onSubmit={e => { e.preventDefault(); if (!busy) void send(draft) }}>
          <textarea ref={input} rows={1} maxLength={4000} value={draft} disabled={listening}
            aria-label="Mensaje para JARVIS" placeholder="Escribe a JARVIS…"
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                if (!busy) void send(draft)
              }
            }} />
          <div className="jarvis-actions">
            <span>✦</span> Gemini
            {voiceEnabled ? (
              <>
                <button className="jarvis-voice" type="button" onClick={listening ? stopListening : startListening} disabled={busy}>
                  <Mic size={16} />{listening ? 'Cancelar escucha' : 'Hablar'}
                </button>
                <button className="jarvis-voice" type="button" onClick={disableVoice} aria-label="Desactivar voz">
                  <MicOff size={16} /><span>Desactivar voz</span>
                </button>
              </>
            ) : (
              <button className="jarvis-voice" type="button" onClick={enableVoice}>
                <Mic size={16} />Activar voz
              </button>
            )}
            {busy ? <button className="jarvis-send" type="button" key="stop" aria-label="Detener respuesta" onClick={stop}><Square size={15} fill="currentColor" /></button>
              : <button className="jarvis-send" type="submit" key="send" aria-label="Enviar mensaje" disabled={!draft.trim() || listening}><ArrowUp size={21} /></button>}
          </div>
        </form>
        {listening && <div className="jarvis-voice-feedback" role="status">Escuchando… Habla para enviar tu mensaje.</div>}
        {voiceError && <div className="jarvis-voice-feedback jarvis-voice-error" role="alert">{voiceError}</div>}
        <small>JARVIS puede cometer errores. Verifica la información importante.</small>
      </div>
    </main>
  )
}
