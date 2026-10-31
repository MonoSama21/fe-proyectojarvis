import { useState } from 'react'
import couplePhoto from '../../assets/img/mylene2401-couple-8273974_1280.jpg'
import sunsetPhoto from '../../assets/img/mylene2401-couple-8273974_1280.jpg'
import coupleIllustration from '../../assets/img/pareja-ilustracion.png'

interface InvitationCoverProps {
  onOpen: () => void
}

export const InvitationCover = ({ onOpen }: InvitationCoverProps) => {
  const [isOpening, setIsOpening] = useState(false)

  const handleOpen = () => {
    if (isOpening) {
      return
    }

    setIsOpening(true)
    window.setTimeout(onOpen, 4000)
  }

  return (
    <main className={`invitation-cover${isOpening ? ' invitation-cover--opening' : ''}`}>
      <div className="invitation-cover__ornament invitation-cover__ornament--top" aria-hidden="true">
        {/**
        <span>❋</span>
        <span>❈</span>
        <span>❋</span>
         **/}
      </div>

      <div className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-12 text-center">
        <p className="invitation-cover__kicker mb-5 font-semibold tracking-[0.35em] text-stone-600">
          NUESTRA BODA
        </p>
        <h1 className="font-script text-stone-800">
          Vivian <span className="text-rose-700">&amp;</span> Dieter
        </h1>
        <p className="invitation-cover__date mt-4 uppercase tracking-[0.25em] text-stone-500">
          13 de febrero de 2027
        </p>

        <div className="invitation-envelope-stage mt-14 sm:mt-16">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            aria-label="Abrir invitación"
            className="invitation-envelope focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300"
          >
            <span className="invitation-envelope__flap invitation-envelope__flap--left" />
            <span className="invitation-envelope__flap invitation-envelope__flap--right" />
            <span className="invitation-envelope__flap invitation-envelope__flap--front" />
            <span className="invitation-envelope__body" />
            <span className="invitation-envelope__seal">
              <img
                src="/assets/sellomatrimonial.png"
                alt="Sello matrimonial"
                className="invitation-envelope__seal-image"
              />
            </span>
          </button>

          <div className="invitation-memories" aria-hidden={!isOpening}>
            <img
              src={sunsetPhoto}
              alt=""
              className="invitation-memory invitation-memory--left"
            />
            <div className="invitation-memory invitation-memory--center">
              <img src={coupleIllustration} alt="" />
              <span>Te invitamos a celebrar</span>
              <strong>Vivian &amp; Dieter</strong>
            </div>
            <img
              src={couplePhoto}
              alt=""
              className="invitation-memory invitation-memory--right"
            />
          </div>
        </div>

        <p className="invitation-cover__instruction mt-14 font-semibold tracking-[0.28em] text-stone-500 sm:mt-16">
          CLIC PARA ABRIR LA INVITACIÓN
        </p>
      </div>

      <div className="invitation-cover__ornament invitation-cover__ornament--bottom" aria-hidden="true">
        {/**
        <span>❋</span>
        <span>❈</span>
        <span>❋</span>
         **/}
      </div>
    </main>
  )
}