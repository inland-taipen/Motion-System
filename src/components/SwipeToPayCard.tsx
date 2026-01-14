import { useState } from 'react'
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion'

interface SwipeToPayCardProps {
  onSuccess?: () => void
}

const SwipeToPayCard = ({ onSuccess }: SwipeToPayCardProps) => {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const x = useMotionValue(0)
  const width = 320
  const threshold = width * 0.7

  const opacity = useTransform(x, [0, threshold], [1, 0])
  const scale = useTransform(x, [0, threshold], [1, 0.9])
  const backgroundProgress = useTransform(
    x,
    [0, threshold],
    ['0%', '100%']
  )

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x >= threshold) {
      setIsUnlocked(true)
      setIsProcessing(true)
      
      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false)
        if (onSuccess) {
          onSuccess()
        }
        // Reset after 2 seconds
        setTimeout(() => {
          setIsUnlocked(false)
          x.set(0)
        }, 2000)
      }, 2000)
    } else {
      // Spring back if not far enough
      x.set(0)
    }
  }

  const resetCard = () => {
    setIsUnlocked(false)
    setIsProcessing(false)
    x.set(0)
  }

  return (
    <div className="w-full max-w-sm">
      <motion.div
        className="relative bg-gradient-to-br from-cyan-600 to-blue-600 rounded-3xl p-8 overflow-hidden"
        style={{ scale }}
      >
        {/* Background gradient that fills as you swipe */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500"
          style={{ width: backgroundProgress }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-white/80 text-sm mb-1">Total Amount</p>
              <h2 className="text-3xl font-bold text-white">$127.50</h2>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-white/90">
              <span>Subtotal</span>
              <span>$120.00</span>
            </div>
            <div className="flex justify-between text-white/90">
              <span>Tax</span>
              <span>$7.50</span>
            </div>
            <div className="h-px bg-white/20 my-2" />
            <div className="flex justify-between text-white font-semibold">
              <span>Total</span>
              <span>$127.50</span>
            </div>
          </div>

          {/* Swipeable button */}
          <div className="relative">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: threshold }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="relative z-20 cursor-grab active:cursor-grabbing"
              style={{ x }}
              animate={
                isUnlocked
                  ? {
                      x: threshold,
                      transition: { type: 'spring', stiffness: 300, damping: 30 }
                    }
                  : {}
              }
            >
              <motion.div
                className="bg-white rounded-2xl px-6 py-4 flex items-center justify-center gap-3 shadow-lg"
                style={{ opacity }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-cyan-600 border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="font-semibold text-cyan-600">Processing...</span>
                  </>
                ) : isUnlocked ? (
                  <>
                    <motion.svg
                      className="w-5 h-5 text-green-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      initial={{ pathLength: 0, scale: 0 }}
                      animate={{ pathLength: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                    <span className="font-semibold text-green-500">Paid!</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5 text-cyan-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                    <span className="font-semibold text-cyan-600">Swipe to Pay</span>
                  </>
                )}
              </motion.div>
            </motion.div>

            {/* Track background */}
            <div className="absolute inset-0 bg-white/10 rounded-2xl flex items-center justify-end pr-6">
              <motion.div
                className="text-white font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: x.get() > 50 ? 1 : 0 }}
              >
                →
              </motion.div>
            </div>
          </div>

          {isUnlocked && !isProcessing && (
            <motion.button
              onClick={resetCard}
              className="mt-4 w-full py-3 bg-white/20 hover:bg-white/30 text-white rounded-2xl font-semibold transition-colors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Reset
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default SwipeToPayCard
