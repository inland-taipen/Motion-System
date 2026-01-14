import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface ConfettiPiece {
  id: number
  x: number
  y: number
  rotation: number
  color: string
  delay: number
}

const colors = ['#06b6d4', '#3b82f6', '#14b8a6', '#8b5cf6', '#ec4899', '#f59e0b']

const Confetti = ({ trigger }: { trigger: boolean }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    if (trigger) {
      const newPieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -10,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
      }))
      setPieces(newPieces)

      // Clear confetti after animation
      setTimeout(() => {
        setPieces([])
      }, 3000)
    }
  }, [trigger])

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-3 h-3"
          style={{
            left: `${piece.x}%`,
            backgroundColor: piece.color,
          }}
          initial={{
            y: piece.y,
            rotate: piece.rotation,
            scale: 0,
          }}
          animate={{
            y: typeof window !== 'undefined' ? window.innerHeight + 100 : 800,
            rotate: piece.rotation + 360,
            scale: [0, 1, 1, 0],
            x: piece.x + (Math.random() - 0.5) * 200,
          }}
          transition={{
            y: {
              duration: 2,
              delay: piece.delay,
              ease: 'easeOut',
            },
            rotate: {
              duration: 2,
              delay: piece.delay,
            },
            scale: {
              times: [0, 0.1, 0.9, 1],
              duration: 2,
              delay: piece.delay,
            },
            x: {
              duration: 2,
              delay: piece.delay,
              ease: 'easeInOut',
            },
          }}
        />
      ))}
    </div>
  )
}

export default Confetti
