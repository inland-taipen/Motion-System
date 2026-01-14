import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type ButtonState = 'idle' | 'processing' | 'success' | 'error'

interface PayButtonProps {
  onSuccess?: () => void
}

const PayButton = ({ onSuccess }: PayButtonProps) => {
  const [state, setState] = useState<ButtonState>('idle')

  const handleClick = async () => {
    if (state === 'idle') {
      setState('processing')
      
      // Simulate payment processing
      setTimeout(() => {
        // Randomly choose success or error for demo
        const isSuccess = Math.random() > 0.3
        setState(isSuccess ? 'success' : 'error')
        
        if (isSuccess && onSuccess) {
          onSuccess()
        }
        
        // Reset after animation
        setTimeout(() => {
          setState('idle')
        }, isSuccess ? 2000 : 1500)
      }, 2000)
    }
  }

  const getButtonContent = () => {
    switch (state) {
      case 'processing':
        return (
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
            <span>Processing...</span>
          </motion.div>
        )
      case 'success':
        return (
          <motion.div
            className="flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <motion.svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.div>
        )
      case 'error':
        return (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Try Again
          </motion.span>
        )
      default:
        return 'Pay Now'
    }
  }

  return (
    <div className="relative">
      <motion.button
        onClick={handleClick}
        disabled={state === 'processing'}
        className={`
          relative px-8 py-4 rounded-2xl font-semibold text-lg
          overflow-hidden
          ${state === 'idle' 
            ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white' 
            : state === 'success'
            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
            : state === 'error'
            ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
            : 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white'
          }
          disabled:opacity-75
          transition-colors duration-300
        `}
        animate={
          state === 'error'
            ? {
                x: [0, -10, 10, -10, 10, 0],
                transition: { duration: 0.5 }
              }
            : {}
        }
        whileHover={state === 'idle' ? { scale: 1.05 } : {}}
        whileTap={state === 'idle' ? { scale: 0.95 } : {}}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={state}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {getButtonContent()}
          </motion.div>
        </AnimatePresence>
      </motion.button>

      {/* Success overlay that expands to fill screen */}
      <AnimatePresence>
        {state === 'success' && (
          <motion.div
            className="fixed inset-0 bg-gradient-to-br from-green-400 to-emerald-500 z-50 flex items-center justify-center"
            initial={{ scale: 0, borderRadius: '50%', opacity: 0 }}
            animate={{ 
              scale: 1, 
              borderRadius: '0%',
              opacity: 1,
              transition: {
                scale: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                borderRadius: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.4 }
              }
            }}
            exit={{ 
              scale: 0, 
              borderRadius: '50%',
              opacity: 0,
              transition: { duration: 0.4 }
            }}
          >
            <motion.div
              className="text-center space-y-4"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <motion.div
                className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.4
                }}
              >
                <motion.svg
                  className="w-12 h-12 text-green-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <motion.path
                    d="M5 13l4 4L19 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.div>
              <motion.h2
                className="text-4xl font-bold text-white"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Payment Successful!
              </motion.h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default PayButton
