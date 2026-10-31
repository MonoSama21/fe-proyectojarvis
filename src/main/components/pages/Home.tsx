import { useState } from 'react'
import { InvitationCover } from '../sections/InvitationCover'
import { Hero } from '../sections/Hero'
import { WeddingDetails } from '../sections/WeddingDetails'
import { OurStory } from '../sections/OurStory'
import { Timeline } from '../sections/Timeline'
import { Gallery } from '../sections/Gallery'
import { RSVPForm } from '../sections/RSVPForm'
import { Footer } from '../sections/Footer'

export const Home = () => {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false)

  if (!isInvitationOpen) {
    return <InvitationCover onOpen={() => setIsInvitationOpen(true)} />
  }

  return (
    <div className="home-content overflow-hidden">
      <Hero />
      <WeddingDetails />
      <OurStory />
      <Timeline />
      <Gallery />
      <RSVPForm />
      <Footer />
    </div>
  )
}
