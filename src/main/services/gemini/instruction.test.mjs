import assert from 'node:assert/strict'
import { mkdtemp, readFile, rmdir } from 'node:fs/promises'
import { createServer as createHttpServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { createServer as createViteServer } from 'vite'

test('el chat envía la instrucción del Markdown y avisa si no puede cargarla', async t => {
  const originalDir = process.cwd()
  const originalFetch = globalThis.fetch
  const originalKey = process.env.GEMINI_API_KEY
  const vite = await createViteServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom'
  })
  const { default: handler } = await vite.ssrLoadModule('/src/main/services/gemini/route.ts')
  const server = createHttpServer(handler)
  let temporaryDir

  t.after(async () => {
    process.chdir(originalDir)
    globalThis.fetch = originalFetch
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY
    else process.env.GEMINI_API_KEY = originalKey
    if (server.listening) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
    await vite.close()
    if (temporaryDir) await rmdir(temporaryDir)
  })

  process.env.GEMINI_API_KEY = 'test-key'
  let requestBody
  let calls = 0
  globalThis.fetch = async (_url, options) => {
    calls++
    requestBody = JSON.parse(options.body)
    return Response.json({ candidates: [{ content: { parts: [{ text: 'Hola' }] } }] })
  }
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const url = `http://127.0.0.1:${server.address().port}`
  const send = () => originalFetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', text: 'Hola' }] })
  })

  const response = await send()
  const instruction = await readFile(join(originalDir, 'src', 'main', 'services', 'gemini', 'system-instruction.md'), 'utf8')
  assert.equal(response.status, 200)
  assert.equal(requestBody.systemInstruction.parts[0].text, instruction)
  assert.deepEqual(await response.json(), { text: 'Hola' })

  temporaryDir = await mkdtemp(join(tmpdir(), 'jarvis-instruction-'))
  process.chdir(temporaryDir)
  const missingFile = await send()
  assert.equal(missingFile.status, 500)
  assert.deepEqual(await missingFile.json(), { error: 'No se pudo cargar la configuración del asistente.' })
  assert.equal(calls, 1)
})
