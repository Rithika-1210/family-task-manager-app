import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { id: 'personal', title: 'Personal Info' },
  { id: 'account', title: 'Account Details' },
  { id: 'room', title: 'Family Room' },
  { id: 'complete', title: 'Complete' }
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    role: 'Member',
    email: '',
    password: '',
    confirmPassword: '',
    roomAction: 'create', // 'create' or 'join'
    roomCode: '',
    familyName: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const updateForm = (updates) => {
    setForm(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const validateStep = () => {
    switch (currentStep) {
      case 0: // Personal Info
        if (!form.name.trim()) {
          setError('Name is required');
          return false;
        }
        if (!form.role) {
          setError('Please select a role');
          return false;
        }
        return true;
      
      case 1: // Account Details
        if (!form.email) {
          setError('Email is required');
          return false;
        }
        if (!/\S+@\S+\.\S+/.test(form.email)) {
          setError('Please enter a valid email');
          return false;
        }
        if (!form.password) {
          setError('Password is required');
          return false;
        }
        if (form.password.length < 6) {
          setError('Password must be at least 6 characters');
          return false;
        }
        if (form.password !== form.confirmPassword) {
          setError('Passwords do not match');
          return false;
        }
        return true;
      
      case 2: // Room
        if (form.roomAction === 'join' && !form.roomCode) {
          setError('Please enter a room code');
          return false;
        }
        if (form.roomAction === 'create' && !form.familyName) {
          setError('Please enter a family name');
          return false;
        }
        return true;
      
      default:
        return true;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateStep()) return;
    
    if (currentStep < steps.length - 1) {
      nextStep();
      return;
    }
    
    // Final submission
    setIsLoading(true);
    try {
      const userData = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        ...(form.roomAction === 'join' && { roomCode: form.roomCode }),
        ...(form.roomAction === 'create' && { familyName: form.familyName })
      };
      
      const user = await register(userData);
      if (user) {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
      setIsLoading(false);
    }

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Personal Info
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-center">Personal Information</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
              Let's start with some basic information about you
            </p>
            
            <div>
              <label className="label">Full Name</label>
              <input 
                className="input w-full" 
                value={form.name} 
                onChange={(e) => updateForm({ name: e.target.value })}
                placeholder="Alex Johnson" 
              />
            </div>
            <div>
              <label className="label">Family Role</label>
              <select 
                className="input w-full" 
                value={form.role} 
                onChange={(e) => updateForm({ role: e.target.value })}
              >
                <option value="Parent">Parent</option>
                <option value="Child">Child</option>
                <option value="Grandparent">Grandparent</option>
                <option value="Other">Other Family Member</option>
              </select>
            </div>
          </div>
        );
        
      case 1: // Account Details
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-center">Create Your Account</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
              Enter your email and create a password
            </p>
            
            <div>
              <label className="label">Email Address</label>
              <input 
                type="email" 
                className="input w-full" 
                value={form.email}
                onChange={(e) => updateForm({ email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input 
                type="password" 
                className="input w-full" 
                value={form.password}
                onChange={(e) => updateForm({ password: e.target.value })}
                placeholder="••••••••"
              />
              <p className="text-xs text-neutral-500 mt-1">Must be at least 6 characters</p>
            </div>
            <div>
              <label className="label">Confirm Password</label>
              <input 
                type="password" 
                className="input w-full" 
                value={form.confirmPassword}
                onChange={(e) => updateForm({ confirmPassword: e.target.value })}
                placeholder="••••••••"
              />
            </div>
          </div>
        );
        
      case 2: // Room
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-center">Family Room</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
              {form.roomAction === 'create' 
                ? 'Create a new family room' 
                : 'Join an existing family room'}
            </p>
            
            <div className="flex space-x-4 mb-6">
              <button
                type="button"
                className={`flex-1 py-2 px-4 rounded-lg border ${
                  form.roomAction === 'create' 
                    ? 'bg-brand-500 text-white border-brand-500' 
                    : 'border-neutral-300 dark:border-neutral-700'
                }`}
                onClick={() => updateForm({ roomAction: 'create' })}
              >
                Create Room
              </button>
              <button
                type="button"
                className={`flex-1 py-2 px-4 rounded-lg border ${
                  form.roomAction === 'join' 
                    ? 'bg-brand-500 text-white border-brand-500' 
                    : 'border-neutral-300 dark:border-neutral-700'
                }`}
                onClick={() => updateForm({ roomAction: 'join' })}
              >
                Join Room
              </button>
            </div>
            
            {form.roomAction === 'create' ? (
              <div>
                <label className="label">Family Name</label>
                <input 
                  type="text" 
                  className="input w-full" 
                  value={form.familyName}
                  onChange={(e) => updateForm({ familyName: e.target.value })}
                  placeholder="e.g., The Smiths"
                />
                <p className="text-xs text-neutral-500 mt-2">
                  This will be the name of your family room
                </p>
              </div>
            ) : (
              <div>
                <label className="label">Room Code</label>
                <input 
                  type="text" 
                  className="input w-full uppercase" 
                  value={form.roomCode}
                  onChange={(e) => updateForm({ roomCode: e.target.value.toUpperCase() })}
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                />
                <p className="text-xs text-neutral-500 mt-2">
                  Get this code from your family admin
                </p>
              </div>
            )}
          </div>
        );
        
      case 3: // Complete
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">All Set!</h2>
            <p className="text-neutral-500 dark:text-neutral-400 mb-8">
              Your account has been created successfully.
              {form.roomAction === 'create' && (
                <span className="block mt-2 font-medium">
                  Your room code is: <span className="text-brand-500 font-mono">{form.roomCode || 'GENERATING...'}</span>
                </span>
              )}
            </p>
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Setting up your account...' : 'Go to Dashboard'}
            </button>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black">
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Progress Steps */}
          {currentStep < steps.length - 1 && (
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                {steps.map((step, index) => (
                  <div 
                    key={step.id}
                    className={`flex flex-col items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
                  >
                    <div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                        index <= currentStep 
                          ? 'bg-brand-500 text-white' 
                          : 'bg-white dark:bg-slate-800 border border-neutral-200 dark:border-slate-700 text-neutral-500'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span className="text-xs mt-2 text-center">{step.title}</span>
                  </div>
                ))}
              </div>
              <div className="h-1 bg-neutral-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-500 transition-all duration-300"
                  style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                />
              </div>
            </div>
          )}
          
          {/* Form Container */}
          <div className="card p-6 md:p-8">
            <div className="text-center mb-6">
              <img src="/src/assets/logo.svg" alt="logo" className="w-12 h-12 mx-auto" />
              <h1 className="text-2xl font-extrabold mt-3 bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">
                {currentStep < steps.length - 1 ? 'Create Account' : 'Welcome!'}
              </h1>
              {currentStep < steps.length - 1 && (
                <p className="text-neutral-500 dark:text-neutral-400">
                  Step {currentStep + 1} of {steps.length - 1}
                </p>
              )}
            </div>
            
            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-lg">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
              
              {/* Navigation Buttons */}
              {currentStep < steps.length - 1 && (
                <div className="mt-8 flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className={`px-4 py-2 rounded-lg ${
                      currentStep === 0 
                        ? 'text-neutral-400 dark:text-neutral-600 cursor-not-allowed' 
                        : 'text-brand-600 dark:text-brand-400 hover:bg-neutral-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-6"
                  >
                    {currentStep === steps.length - 2 ? 'Complete' : 'Continue'}
                  </button>
                </div>
              )}
            </form>
            
            {currentStep === 0 && (
              <p className="mt-6 text-sm text-center text-neutral-500 dark:text-neutral-400">
                Already have an account?{' '}
                <Link to="/login" className="text-brand-600 dark:text-brand-400 font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
