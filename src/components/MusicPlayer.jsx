import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, Volume2 } from 'lucide-react'
import { birthday } from '../data/birthday.js'
import './MusicPlayer.css'

const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const { music } = birthday
  const audioRef = useRef(null)
  const [available, setAvailable] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleError = () => setAvailable(false)

    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('error', handleError)
    }
  }, [])

  // Expose startMusic() to the parent component
  useImperativeHandle(ref, () => ({
    startMusic: async () => {
      const audio = audioRef.current

      if (!audio) return false

      try {
        await audio.play()
        setPlaying(true)
        return true
      } catch (error) {
        console.error('Could not start music:', error)
        setPlaying(false)
        return false
      }
    },
  }))

  if (!music?.src || !available) return null

  const toggle = () => {
    const audio = audioRef.current

    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch((error) => {
          console.error('Could not play music:', error)
          setAvailable(false)
        })
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="auto"
      />

      <motion.button
        type="button"
        className="music-player"
        onClick={toggle}
        aria-label={
          playing
            ? 'Pause background music'
            : `Play ${music.label}`
        }
        aria-pressed={playing}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        <span
          className={`music-player__icon ${
            playing ? 'is-playing' : ''
          }`}
        >
          {playing ? (
            <Pause size={15} strokeWidth={1.8} />
          ) : (
            <Play size={15} strokeWidth={1.8} />
          )}
        </span>

        {playing && (
          <span
            className="music-player__bars"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </span>
        )}

        {!playing && (
          <Volume2
            size={13}
            strokeWidth={1.6}
            className="music-player__hint"
          />
        )}
      </motion.button>
    </>
  )
})

export default MusicPlayer
