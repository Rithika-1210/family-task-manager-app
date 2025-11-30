import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRoom } from '../context/RoomContext'
import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    id: 'basic',
    title: 'Create Your Account',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com', required: true },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Create a strong password', required: true },
    ]
  },
  {
    id: 'family',
    title: 'Family Details',
    fields: [
      { name: 'familyName', label: 'Family Name', type: 'text', placeholder: 'e.g., The Smiths', required: true },
      { 
        name: 'memberCount', 
        label: 'Number of Family Members', 
        type: 'select',
        options: [
          {value: '2', label: '2 members'},
          {value: '3', label: '3 members'},
          {value: '4', label: '4 members'},
          {value: '5', label: '5 members'},
          {value: '6+', label: '6+ members'},
        ],
        required: true 
      },
    ]
  },
  {
    id: 'goals',
    title: 'Your Family Goals',
    description: 'Help us understand how we can best serve your family',
    fields: [
      { 
        name: 'purpose', 
        label: 'What brings you to Family Task App?', 
        type: 'textarea', 
        placeholder: 'E.g., Better task management, family organization, etc.'
      },
      {
        name: 'goals',
        label: 'What are your main goals? (Select all that apply)',
        type: 'checkbox-group',
        options: [
          {id: 'chores', label: 'Manage household chores'},
          {id: 'schedules', label: 'Coordinate family schedules'},
          {id: 'expenses', label: 'Track shared expenses'},
          {id: 'meals', label: 'Plan meals'},
          {id: 'other', label: 'Other'},
        ]
      }
    ]
  }
]

export default function Onboarding() {
  const { register } = useAuth()
  const { createRoom } = useRoom()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    familyName: '',
    memberCount: '4',
    purpose: '',
    goals: [],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        goals: checked 
          ? [...prev.goals, name]
          : prev.goals.filter(g => g !== name)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0))
  }

  const validateStep = (step) => {
    const currentStepFields = steps[step].fields.filter(field => field.required)
    return currentStepFields.every(field => {
      const value = formData[field.name]
      return value && value.toString().trim() !== ''
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateStep(currentStep)) {
      return
    }

    if (currentStep < steps.length - 1) {
      nextStep()
      return
    }

    setIsSubmitting(true)
    try {
      // Register user
      const user = await register(
        formData.name, 
        formData.email, 
        formData.password, 
        'Admin'
      )
      
      // Create room with additional metadata
      const room = await createRoom(user, {
        familyName: formData.familyName,
        memberCount: formData.memberCount,
        purpose: formData.purpose,
        goals: formData.goals,
      })
      
      navigate('/onboarding/success', { 
        state: { 
          roomCode: room.code,
          familyName: formData.familyName
        } 
      })
    } catch (error) {
      console.error('Registration failed:', error)
      // Handle error (show error message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentStepData = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1
  const canProceed = validateStep(currentStep)

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="relative">
            {/* Progress line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-slate-700 -translate-y-1/2 z-0">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500 ease-in-out"
                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              />
            </div>
            
            {/* Steps */}
            <div className="relative z-10 flex justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-base font-semibold transition-all duration-300
                        ${currentStep >= index 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50' 
                          : 'bg-white border-2 border-gray-300 text-gray-500 dark:bg-slate-700 dark:border-slate-600'}
                        ${currentStep === index ? 'scale-110' : ''}`}
                    >
                      {index + 1}
                    </div>
                    <span className={`mt-3 text-sm font-medium transition-colors duration-300 ${
                      currentStep === index 
                        ? 'text-indigo-600 dark:text-indigo-400 font-semibold' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="p-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                {currentStepData.title}
              </h2>
              {currentStepData.description && (
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                  {currentStepData.description}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ 
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1] // Custom ease for smoother animation
                  }}
                  className="space-y-8"
                >
                  {currentStepData.fields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-0.5">*</span>}
                      </label>
                      
                      {field.type === 'select' ? (
                        <select
                          name={field.name}
                          value={formData[field.name] || ''}
                          onChange={(e) => handleSelectChange(field.name, e.target.value)}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                          required={field.required}
                        >
                          {field.options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <textarea
                          name={field.name}
                          value={formData[field.name] || ''}
                          onChange={handleChange}
                          rows={3}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                          placeholder={field.placeholder}
                        />
                      ) : field.type === 'checkbox-group' ? (
                        <div className="space-y-2">
                          {field.options.map((option) => (
                            <div key={option.id} className="flex items-center">
                              <input
                                id={option.id}
                                name={option.id}
                                type="checkbox"
                                checked={formData.goals.includes(option.id)}
                                onChange={handleChange}
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700"
                              />
                              <label htmlFor={option.id} className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name] || ''}
                          onChange={handleChange}
                          className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 transition duration-200 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400 h-11 px-4"
                          placeholder={field.placeholder}
                          required={field.required}
                        />
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-between pt-8 mt-6 border-t border-gray-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className={`inline-flex items-center px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    currentStep === 0 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-slate-800 dark:text-slate-500' 
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700/70 hover:shadow-sm'
                  }`}
                >
                  Back
                </button>
                
                <button
                  type="submit"
                  disabled={!canProceed || isSubmitting}
                  className={`inline-flex items-center px-8 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    !canProceed || isSubmitting
                      ? 'bg-indigo-400 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg hover:shadow-indigo-100 dark:shadow-indigo-900/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:-translate-y-0.5 transform'
                  }`}
                >
                  {isSubmitting ? (
                    'Processing...'
                  ) : isLastStep ? (
                    'Create Family Room'
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
