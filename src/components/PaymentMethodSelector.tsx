import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PaymentMethod {
  id: string
  name: string
  icon: string
  last4?: string
  type: 'card' | 'wallet' | 'bank'
  color: string
}

const paymentMethods: PaymentMethod[] = [
  {
    id: '1',
    name: 'Visa Card',
    icon: '💳',
    last4: '4242',
    type: 'card',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: '2',
    name: 'Apple Pay',
    icon: '🍎',
    type: 'wallet',
    color: 'from-gray-800 to-gray-900',
  },
  {
    id: '3',
    name: 'PayPal',
    icon: '💙',
    type: 'wallet',
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: '4',
    name: 'Bank Account',
    icon: '🏦',
    last4: '7890',
    type: 'bank',
    color: 'from-teal-500 to-cyan-500',
  },
]

const PaymentMethodSelector = () => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(paymentMethods[0])
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="space-y-4">
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-4 flex items-center justify-between text-white"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{selectedMethod.icon}</span>
          <div className="text-left">
            <p className="font-semibold">{selectedMethod.name}</p>
            {selectedMethod.last4 && (
              <p className="text-sm text-white/80">•••• {selectedMethod.last4}</p>
            )}
          </div>
        </div>
        <motion.svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-2 overflow-hidden"
          >
            {paymentMethods.map((method, index) => (
              <motion.button
                key={method.id}
                onClick={() => {
                  setSelectedMethod(method)
                  setIsExpanded(false)
                }}
                className={`w-full rounded-xl p-4 flex items-center justify-between transition-all ${
                  selectedMethod.id === method.id
                    ? `bg-gradient-to-r ${method.color} text-white`
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{method.icon}</span>
                  <div className="text-left">
                    <p className="font-semibold">{method.name}</p>
                    {method.last4 && (
                      <p className="text-sm opacity-80">•••• {method.last4}</p>
                    )}
                  </div>
                </div>
                {selectedMethod.id === method.id && (
                  <motion.svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default PaymentMethodSelector
