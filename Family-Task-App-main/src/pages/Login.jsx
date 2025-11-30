import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRoom } from '../context/RoomContext'

const FAMILY_MEMBERS = [
  { name: 'Prabhakaran', email: 'prabhakaran@family.com', role: 'Parent', avatar: '👨' },
  { name: 'Prema', email: 'prema@family.com', role: 'Parent', avatar: '👩' },
  { name: 'Harini', email: 'harini@family.com', role: 'Child', avatar: '👧' },
  { name: 'Yaazhin', email: 'yaazhin@family.com', role: 'Child', avatar: '👦' },
];

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { state } = useRoom()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showManualLogin, setShowManualLogin] = useState(false)
  const [familyCode] = useState(localStorage.getItem('familyCode') || '')

  useEffect(() => {
    // Store family code in localStorage for future reference
    if (familyCode) {
      localStorage.setItem('familyCode', familyCode)
    }
  }, [familyCode])

  const handleFamilyMemberLogin = (email) => {
    const member = FAMILY_MEMBERS.find(m => m.email === email)
    if (member) {
      const password = email.split('@')[0] + '123' // Generate password based on email
      handleLogin(email, password)
    }
  }

  const handleLogin = (email, password) => {
    const user = login(email, password)
    if (user) {
      if (state?.inRoom || state?.isAdmin) return navigate('/app', { replace: true })
      if (state?.pending) return navigate('/pending', { replace: true })
      return navigate('/join', { replace: true })
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    handleLogin(form.email, form.password)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-fuchsia-300/40 dark:bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-sky-300/40 dark:bg-sky-500/20 blur-3xl" />
      </div>
      <div className="relative min-h-[70vh] flex items-center justify-center p-6">
        <div className="card w-full max-w-md p-6">
          <div className="text-center mb-5">
            <img src="/src/assets/logo.svg" alt="logo" className="w-12 h-12 mx-auto" />
            <h1 className="text-2xl font-extrabold mt-2 bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">
              Family Login
            </h1>
            {familyCode && (
              <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <p className="text-sm font-medium">Family Code: <span className="font-mono text-blue-600 dark:text-blue-300">{familyCode}</span></p>
              </div>
            )}
          </div>

          {!showManualLogin ? (
            <>
              <div className="mb-6">
                <h3 className="text-center text-lg font-medium mb-4">Welcome to Our Family</h3>
                <p className="text-center text-gray-600 dark:text-gray-300 mb-4">
                  Please select your profile to sign in
                </p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {FAMILY_MEMBERS.map((member) => (
                    <button
                      key={member.email}
                      onClick={() => handleFamilyMemberLogin(member.email)}
                      className="flex flex-col items-center p-4 border rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="text-4xl mb-2">{member.avatar}</div>
                      <div className="text-center">
                        <div className="font-medium text-gray-900 dark:text-white">{member.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{member.role}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowManualLogin(true)}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Or sign in with email and password
              </button>
            </>
          ) : (
            <>
              <form className="space-y-3" onSubmit={onSubmit}>
                <div>
                  <label className="label">Email</label>
                  <input 
                    className="input" 
                    type="email" 
                    value={form.email} 
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))} 
                    placeholder="you@example.com" 
                    required 
                  />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input 
                    className="input" 
                    type="password" 
                    value={form.password} 
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))} 
                    placeholder="••••••••" 
                    required 
                  />
                </div>
                <button className="btn-primary w-full">Login</button>
              </form>
              <button
                onClick={() => setShowManualLogin(false)}
                className="mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline block mx-auto"
              >
                Back to family members
              </button>
            </>
          )}

          <p className="mt-6 text-sm text-center text-neutral-600 dark:text-neutral-300">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
