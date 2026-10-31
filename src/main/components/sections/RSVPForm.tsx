import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { Send, UserCheck } from 'lucide-react'

const RSVP_STORAGE_KEY = 'wedding-rsvps'

export const RSVPForm = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const response = Object.fromEntries(formData.entries())
    const storedResponses = JSON.parse(
      localStorage.getItem(RSVP_STORAGE_KEY) || '[]',
    )

    localStorage.setItem(
      RSVP_STORAGE_KEY,
      JSON.stringify([...storedResponses, response]),
    )
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <section id="rsvp" className="home-section home-rsvp bg-white px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <UserCheck className="mx-auto mb-6 h-16 w-16 text-rose-500" />
          <h2 className="font-script text-6xl text-rose-600 md:text-7xl">
            Confirma tu Asistencia
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Tu presencia es el mejor regalo. Confirma tu asistencia a nuestro día
            especial.
          </p>
        </motion.div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl bg-gradient-to-br from-rose-50 to-amber-50 p-8 shadow-2xl md:p-12"
        >
          <div>
            <label htmlFor="fullName" className="mb-2 block font-semibold text-gray-700">
              Nombre completo
            </label>
            <input
              required
              id="fullName"
              name="fullName"
              type="text"
              className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block font-semibold text-gray-700">
              Correo electrónico
            </label>
            <input
              required
              id="email"
              name="email"
              type="email"
              className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3"
            />
          </div>

          <fieldset>
            <legend className="mb-3 font-semibold text-gray-700">¿Asistirás?</legend>
            <div className="space-y-3">
              <label className="flex items-center gap-3 rounded-xl border-2 border-gray-200 bg-white p-4">
                <input required name="willAttend" type="radio" value="Sí" />
                Sí, asistiré
              </label>
              <label className="flex items-center gap-3 rounded-xl border-2 border-gray-200 bg-white p-4">
                <input required name="willAttend" type="radio" value="No" />
                No podré asistir
              </label>
            </div>
          </fieldset>

          <div>
            <label htmlFor="message" className="mb-2 block font-semibold text-gray-700">
              Mensaje (opcional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full resize-none rounded-xl border-2 border-gray-200 bg-white px-4 py-3"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-8 py-4 font-bold text-white"
          >
            <Send className="h-5 w-5" />
            Confirmar asistencia
          </button>

          {submitted && (
            <p role="status" className="text-center font-semibold text-rose-600">
              ¡Gracias por confirmar tu asistencia!
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
