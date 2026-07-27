import { useState } from 'react'
import Background from './components/Background'
import MusicPlayer from './components/MusicPlayer'
import Opening from './components/Opening'
import Hero from './components/Hero'
import WhyYou from './components/WhyYou'
import Truths from './components/Truths'
import HeartGame from './components/HeartGame'
import GiftGame from './components/GiftGame'
import HeartDetector from './components/HeartDetector'
import Memories from './components/Memories'
import Letter from './components/Letter'
import Reasons from './components/Reasons'
import Counter from './components/Counter'
import FinalQuestion from './components/FinalQuestion'
import Ending from './components/Ending'
import { useMusic } from './hooks/useMusic'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [showEnding, setShowEnding] = useState(false)
  const music = useMusic()

  return (
    <div className="relative min-h-screen text-white">
      <Background intensity={showEnding ? 1.4 : 1} />

      {!opened && (
        <Opening
          onComplete={() => setOpened(true)}
          onStartMusic={() => music.play('romantic')}
        />
      )}

      {opened && (
        <>
          <MusicPlayer isPlaying={music.isPlaying} onToggle={music.toggle} />

          <main>
            <Hero />
            <WhyYou />
            <Truths />
            <HeartGame />
            <GiftGame />
            <HeartDetector />
            <Memories />
            <Letter />
            <Reasons />
            <Counter />
            <FinalQuestion
              onAccepted={() => setShowEnding(true)}
              onJoyfulMusic={music.switchToJoyful}
            />
            <Ending visible={showEnding} />
          </main>
        </>
      )}
    </div>
  )
}
