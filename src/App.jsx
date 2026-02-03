import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [hasAccepted, setHasAccepted] = useState(false)
  const [noButtonMoved, setNoButtonMoved] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const audioRef = useRef(null)

  // Floating hearts animation
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 4,
        size: 15 + Math.random() * 25
      }
      setHearts(prev => [...prev, newHeart])

      // Remove old hearts
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id))
      }, 7000)
    }, 500)

    return () => clearInterval(interval)
  }, [])

  const moveNoButton = () => {
    setNoButtonMoved(true)
    const maxX = window.innerWidth - 150
    const maxY = window.innerHeight - 60
    setNoButtonPosition({
      x: Math.random() * maxX - maxX / 2,
      y: Math.random() * maxY - maxY / 2
    })
  }

  const handleYes = () => {
    setHasAccepted(true)

    // Launch confetti
    const duration = 5 * 1000
    const end = Date.now() + duration

    const heartShape = confetti.shapeFromPath({
      path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
    })

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff6b9d', '#ff8fab', '#ffb3c6', '#ffc2d1', '#ff477e']
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff6b9d', '#ff8fab', '#ffb3c6', '#ffc2d1', '#ff477e']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()

    // Extra burst
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff6b9d', '#ff8fab', '#ffb3c6', '#ffc2d1', '#ff477e', '#c9184a']
    })
  }

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsMusicPlaying(!isMusicPlaying)
    }
  }

  return (
    <div className="app">
      {/* Floating hearts background */}
      <div className="hearts-container">
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              animationDuration: `${heart.animationDuration}s`,
              fontSize: `${heart.size}px`
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Music toggle */}
      <button className="music-toggle" onClick={toggleMusic}>
        {isMusicPlaying ? '🔊' : '🔇'}
      </button>

      {/* Audio element - Careless Whisper */}
      <audio ref={audioRef} loop>
        <source src={import.meta.env.BASE_URL + "music.mp3"} type="audio/mpeg" />
      </audio>

      {!hasAccepted ? (
        <div className="question-container">
          <div className="couple-photos">
            <img
              src={import.meta.env.BASE_URL + "valentin.jpg"}
              alt="Valentin"
              className="profile-img"
            />
            <span className="heart-between">❤️</span>
            <img
              src={import.meta.env.BASE_URL + "charlotte.jpg"}
              alt="Charlotte"
              className="profile-img"
            />
          </div>

          <h1 className="title">Charlotte</h1>
          <h2 className="question">Veux-tu être ma Valentine ? 💕</h2>

          <div className="buttons-container">
            <button className="btn btn-yes" onClick={handleYes}>
              Oui ! 💖
            </button>
            <button
              className="btn btn-no"
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              style={{
                transform: noButtonMoved
                  ? `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`
                  : 'none',
                position: noButtonMoved ? 'absolute' : 'relative'
              }}
            >
              Non 😢
            </button>
          </div>

          {noButtonMoved && (
            <p className="hint">Hehe, tu ne peux pas dire non ! 😏</p>
          )}
        </div>
      ) : (
        <div className="accepted-container">
          <div className="celebration-emoji">🎉💖🎉</div>
          <h1 className="accepted-title">Yaaay !</h1>
          <p className="accepted-message">
            Je savais que tu dirais oui ! 🥰
          </p>
          <p className="accepted-submessage">
            Tu viens de faire de moi la personne la plus heureuse ! 💕
          </p>
          <div className="couple-photos celebration">
            <img
              src={import.meta.env.BASE_URL + "valentin.jpg"}
              alt="Valentin"
              className="profile-img"
            />
            <span className="heart-between big">❤️</span>
            <img
              src={import.meta.env.BASE_URL + "charlotte.jpg"}
              alt="Charlotte"
              className="profile-img"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
