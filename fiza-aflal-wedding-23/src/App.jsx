import { useEffect, useState } from 'react'
import CoupleReveal from './components/CoupleReveal'
import InvitationLetter from './components/InvitationLetter'
import SaveTheDate from './components/SaveTheDate'
import WeddingDay from './components/WeddingDay'
import Venue from './components/Venue'
import DressCode from './components/DressCode'
import RSVP from './components/RSVP'
import Closing from './components/Closing'
import MusicToggle from './components/MusicToggle'
import { playMusic, primeMusic } from './lib/music'
import { media } from './config/wedding'

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    primeMusic()

    // The curtains open on their own as soon as the photo and fonts are ready
    let done = false
    const open = () => { if (!done) { done = true; setOpened(true) } }
    const img = new Image()
    img.src = media.couplePhoto
    Promise.all([
      img.decode ? img.decode().catch(() => {}) : Promise.resolve(),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(() => setTimeout(open, 1600))
    const safety = setTimeout(open, 4000)

    // Browsers only allow music after the guest's first touch / click
    const startMusic = () => {
      playMusic()
      window.removeEventListener('pointerdown', startMusic)
      window.removeEventListener('keydown', startMusic)
    }
    window.addEventListener('pointerdown', startMusic)
    window.addEventListener('keydown', startMusic)
    return () => {
      clearTimeout(safety)
      window.removeEventListener('pointerdown', startMusic)
      window.removeEventListener('keydown', startMusic)
    }
  }, [])

  return (
    <>
      <MusicToggle />
      <main id="top">
        <CoupleReveal opened={opened} />
        <InvitationLetter />
        <SaveTheDate />
        <WeddingDay />
        <Venue />
        <DressCode />
        <RSVP />
        <Closing />
      </main>
    </>
  )
}
