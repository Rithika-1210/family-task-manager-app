import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

export default function SuccessPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { roomCode, familyName } = state || {}
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    if (!roomCode) {
      navigate('/onboarding')
    }
    
    // Auto hide confetti after 5 seconds
    const timer = setTimeout(() => {
      setShowConfetti(false)
    }, 5000)
    
    return () => clearTimeout(timer)
  }, [roomCode, navigate])

  if (!roomCode) return null

  // Confetti component
  const Confetti = () => {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-50">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -50,
              scale: Math.random() * 0.5 + 0.5,
              opacity: 1,
            }}
            animate={{
              y: window.innerHeight + 100,
              x: Math.random() * window.innerWidth * 0.5,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4 relative overflow-hidden">
      <AnimatePresence>
        {showConfetti && <Confetti />}
      </AnimatePresence>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative z-10 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 max-w-2xl w-full mx-4 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 10 }}
          className="w-32 h-32 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <motion.svg
            className="w-16 h-16 text-green-500 dark:text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </motion.svg>
        </motion.div>
        
        <motion.h1 
          className="text-4xl font-bold text-gray-900 dark:text-white mb-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Welcome{user?.name ? `, ${user.name}` : ''}!
        </motion.h1>
        
        <motion.p 
          className="text-xl text-gray-600 dark:text-gray-300 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Your family room <span className="font-semibold text-indigo-600 dark:text-indigo-400">{familyName || ''}</span> has been created successfully!
        </motion.p>
        
        <motion.div 
          className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-6 mb-8 border border-gray-100 dark:border-slate-700"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Share this code with family members:</p>
          <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-lg p-3 border border-gray-200 dark:border-slate-700">
            <span className="font-mono text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {roomCode}
            </span>
            <button 
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(roomCode)
                  // You could add a toast notification here
                  alert('Code copied to clipboard!')
                } catch (err) {
                  console.error('Failed to copy: ', err)
                }
              }}
              className="p-2 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 rounded-full hover:bg-indigo-50 dark:hover:bg-slate-700 transition-colors"
              aria-label="Copy to clipboard"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => navigate('/app')}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform flex-1 max-w-xs mx-auto sm:mx-0"
          >
            Go to Dashboard
          </button>
          
          <button
            onClick={() => {
              const shareText = `Join my family room on Family Task App! Use this code: ${roomCode}`
              if (navigator.share) {
                navigator.share({
                  title: 'Join my family room',
                  text: shareText,
                }).catch(console.error)
              } else {
                // Fallback for browsers that don't support Web Share API
                navigator.clipboard.writeText(shareText)
                alert('Invitation text copied to clipboard!')
              }
            }}
            className="px-8 py-3 bg-white hover:bg-gray-50 text-indigo-600 font-medium rounded-lg border border-indigo-200 transition-colors shadow hover:shadow-md flex-1 max-w-xs mx-auto sm:mx-0 dark:bg-slate-800 dark:border-slate-700 dark:text-indigo-400 dark:hover:bg-slate-700"
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share Invite
            </div>
          </button>
        </motion.div>
        
        <motion.p 
          className="mt-8 text-sm text-gray-500 dark:text-gray-400"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          You can find this code anytime in your account settings.
        </motion.p>
      </motion.div>
    </div>
  )
}
