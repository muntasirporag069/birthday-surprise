import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Intro from './components/Intro.jsx'
import Hero from './components/Hero.jsx'
import Memories from './components/Memories.jsx'
import Reasons from './components/Reasons.jsx'
import Constellation from './components/Constellation.jsx'
import Letter from './components/Letter.jsx'
import GiftReveal from './components/GiftReveal.jsx'
import FinalReveal from './components/FinalReveal.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import './App.css'

export default function App() {
  const [entered, setEntered] = useState(false)
  const musicRef = useRef(null)

  const handleEnter = () => {
    setEntered(true)
  }

  const handleStartMusic = () => {
    musicRef.current?.startMusic()
  }

  return (
    <>
      <AnimatePresence>
        {!entered && (
          <Intro
            key="intro"
            onEnter={handleEnter}
            onStartMusic={handleStartMusic}
          />
        )}
      </AnimatePresence>

      {entered && (
        <main className="site">
          <Hero />
          <Memories />
          <Reasons />
          <Constellation />
          <Letter />
          <GiftReveal />
          <FinalReveal />
        </main>
      )}

      {/* MusicPlayer stays mounted so Enter can start the audio */}
      <MusicPlayer ref={musicRef} />
    </>
  )
}
