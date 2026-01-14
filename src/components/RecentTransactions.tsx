import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Transaction {
  id: string
  merchant: string
  amount: string
  date: string
  type: 'debit' | 'credit'
}

const initialTransactions: Transaction[] = [
  { id: '1', merchant: 'Starbucks', amount: '-$5.45', date: 'Today', type: 'debit' },
  { id: '2', merchant: 'Amazon', amount: '-$89.99', date: 'Yesterday', type: 'debit' },
  { id: '3', merchant: 'Salary Deposit', amount: '+$3,500.00', date: '2 days ago', type: 'credit' },
  { id: '4', merchant: 'Uber', amount: '-$12.50', date: '3 days ago', type: 'debit' },
  { id: '5', merchant: 'Spotify', amount: '-$9.99', date: '1 week ago', type: 'debit' },
  { id: '6', merchant: 'Netflix', amount: '-$15.99', date: '1 week ago', type: 'debit' },
]

const RecentTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)

  const handleDelete = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-6 border border-gray-700/50">
      <div className="space-y-3">
        <AnimatePresence>
          {transactions.map((transaction) => (
            <motion.div
              key={transaction.id}
              layout
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ 
                opacity: 0, 
                x: -100,
                transition: { duration: 0.3 }
              }}
              transition={{ 
                layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.2 },
                y: { duration: 0.3 }
              }}
              className="bg-gradient-to-r from-gray-800/80 to-gray-700/50 rounded-2xl p-4 border border-gray-700/30 hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <motion.div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                      transaction.type === 'credit'
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                        : 'bg-gradient-to-br from-cyan-500 to-blue-500'
                    }`}
                    layoutId={`icon-${transaction.id}`}
                  >
                    {transaction.merchant.charAt(0)}
                  </motion.div>
                  
                  <div className="flex-1">
                    <motion.h3 
                      className="font-semibold text-white"
                      layoutId={`merchant-${transaction.id}`}
                    >
                      {transaction.merchant}
                    </motion.h3>
                    <motion.p 
                      className="text-sm text-gray-400"
                      layoutId={`date-${transaction.id}`}
                    >
                      {transaction.date}
                    </motion.p>
                  </div>
                  
                  <motion.span
                    className={`font-bold text-lg ${
                      transaction.type === 'credit' ? 'text-green-400' : 'text-red-400'
                    }`}
                    layoutId={`amount-${transaction.id}`}
                  >
                    {transaction.amount}
                  </motion.span>
                </div>

                <motion.button
                  onClick={() => handleDelete(transaction.id)}
                  className="ml-4 p-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {transactions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 text-gray-400"
          >
            No transactions found
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default RecentTransactions
