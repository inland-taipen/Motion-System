import { useState } from 'react'
import { motion } from 'framer-motion'

const steps = [
  { id: 1, label: 'Details', icon: '📝' },
  { id: 2, label: 'Payment', icon: '💳' },
  { id: 3, label: 'Review', icon: '👀' },
  { id: 4, label: 'Confirm', icon: '✅' },
]

const ProgressSteps = () => {
  const [currentStep, setCurrentStep] = useState(1)

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const resetSteps = () => {
    setCurrentStep(1)
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50">
      <div className="space-y-8">
        {/* Progress Bar */}
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-700 -translate-y-1/2" />
          <motion.div
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 -translate-y-1/2"
            initial={{ width: '0%' }}
            animate={{
              width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
            }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />

          <div className="relative flex justify-between">
            {steps.map((step, index) => {
              const isActive = currentStep >= step.id
              const isCurrent = currentStep === step.id

              return (
                <div key={step.id} className="flex flex-col items-center">
                  <motion.button
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-xl font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                    onClick={() => setCurrentStep(step.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    animate={
                      isCurrent
                        ? {
                            scale: [1, 1.2, 1],
                            boxShadow: [
                              '0 0 0 0px rgba(6, 182, 212, 0.4)',
                              '0 0 0 10px rgba(6, 182, 212, 0)',
                              '0 0 0 0px rgba(6, 182, 212, 0)',
                            ],
                          }
                        : {}
                    }
                    transition={{ duration: 0.6, repeat: isCurrent ? Infinity : 0 }}
                  >
                    {isActive && currentStep > step.id ? (
                      <motion.svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    ) : (
                      <span>{step.icon}</span>
                    )}
                  </motion.button>
                  <motion.p
                    className={`mt-2 text-sm font-medium ${
                      isActive ? 'text-cyan-400' : 'text-gray-500'
                    }`}
                    animate={{ scale: isCurrent ? 1.1 : 1 }}
                  >
                    {step.label}
                  </motion.p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Step Content */}
        <motion.div
          key={currentStep}
          className="text-center py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-white mb-2">
            Step {currentStep}: {steps[currentStep - 1].label}
          </h3>
          <p className="text-gray-400">
            {currentStep === 1 && 'Enter your payment details'}
            {currentStep === 2 && 'Select your payment method'}
            {currentStep === 3 && 'Review your transaction'}
            {currentStep === 4 && 'Confirm and complete payment'}
          </p>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4">
          <motion.button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-6 py-3 rounded-xl bg-gray-700 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={currentStep > 1 ? { scale: 1.05 } : {}}
            whileTap={currentStep > 1 ? { scale: 0.95 } : {}}
          >
            Previous
          </motion.button>
          {currentStep < steps.length ? (
            <motion.button
              onClick={nextStep}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next
            </motion.button>
          ) : (
            <motion.button
              onClick={resetSteps}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Over
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProgressSteps
