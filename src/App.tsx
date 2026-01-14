import { useState } from 'react'
import PayButton from './components/PayButton'
import RecentTransactions from './components/RecentTransactions'
import SwipeToPayCard from './components/SwipeToPayCard'
import AnimatedBalanceCard from './components/AnimatedBalanceCard'
import PaymentMethodSelector from './components/PaymentMethodSelector'
import ProgressSteps from './components/ProgressSteps'
import ToastNotification, { Toast } from './components/ToastNotification'
import Confetti from './components/Confetti'

function App() {
  const [balance, setBalance] = useState(5420.75)
  const [toast, setToast] = useState<Toast | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)

  const handlePaymentSuccess = () => {
    setShowConfetti(true)
    setToast({
      id: Date.now().toString(),
      message: 'Payment processed successfully!',
      type: 'success',
    })
    setTimeout(() => setShowConfetti(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-cyan-900/20 to-blue-900/20 p-8">
      <Confetti trigger={showConfetti} />
      <ToastNotification toast={toast} onClose={() => setToast(null)} />
      
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="text-center space-y-2">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
            Payment Success & State System
          </h1>
          <p className="text-gray-400 text-lg">Gen Z Fintech Micro-interactions</p>
        </header>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-cyan-300">Balance Card</h2>
          <AnimatedBalanceCard balance={balance} />
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-cyan-300">Payment Method</h2>
          <PaymentMethodSelector />
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-cyan-300">Pay Button</h2>
          <div className="flex justify-center">
            <PayButton onSuccess={handlePaymentSuccess} />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-cyan-300">Progress Steps</h2>
          <ProgressSteps />
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-cyan-300">Recent Transactions</h2>
          <RecentTransactions />
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-cyan-300">Swipe to Pay</h2>
          <div className="flex justify-center">
            <SwipeToPayCard onSuccess={handlePaymentSuccess} />
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
