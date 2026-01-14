import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface AnimatedBalanceCardProps {
  balance: number
  currency?: string
}

const AnimatedBalanceCard = ({ balance, currency = '$' }: AnimatedBalanceCardProps) => {
  const [displayBalance, setDisplayBalance] = useState(0)
  const spring = useSpring(0, { stiffness: 50, damping: 30 })

  useEffect(() => {
    spring.set(balance)
  }, [balance, spring])

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayBalance(Math.round(latest))
    })
    return () => unsubscribe()
  }, [spring])

  return (
    <motion.div
      className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-teal-500 rounded-3xl p-8 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Animated background pattern */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/80 text-sm mb-2">Total Balance</p>
            <motion.h2
              className="text-5xl font-bold text-white"
              key={displayBalance}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {currency}
              {displayBalance.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </motion.h2>
          </div>
          <motion.div
            className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </motion.div>
        </div>

        <div className="flex gap-4">
          <motion.button
            className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white py-3 rounded-xl font-semibold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send
          </motion.button>
          <motion.button
            className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white py-3 rounded-xl font-semibold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Receive
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default AnimatedBalanceCard
