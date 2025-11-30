import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { login, register } from '../services/authService';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('member');
  const [familyName, setFamilyName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/app';

  // Redirect if already logged in
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    if (currentUser) {
      navigate(from, { replace: true });
    }
  }, [navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (mode === 'login') {
        // Use the authLogin function from the AuthContext
        const result = await authLogin(email, password);
        if (!result.success) {
          throw new Error(result.error || 'Login failed');
        }
      } else {
        // Register flow
        const result = await register({
          name,
          email,
          password,
          role,
          familyName,
          roomCode: isJoining && roomCode ? roomCode : undefined
        });
        
        if (!result.success) {
          throw new Error(result.error || 'Registration failed');
        }
        
        // After successful registration, log in the user
        await authLogin(email, password);
      }
    } catch (err) {
      console.error('Authentication error:', err);
      setError(err.message || 'An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-fuchsia-300/40 blur-3xl" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl" />
      </div>
      <div className="relative min-h-screen flex items-center justify-center p-6">
        <div className="card w-full max-w-md p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-lg">
          <div className="text-center mb-5">
            <img src="/src/assets/logo.svg" alt="logo" className="w-12 h-12 mx-auto" />
            <h1 className="text-2xl font-extrabold mt-2 bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">
              {isJoining ? 'Join a Family' : 'Welcome to Family Task Assistant'}
            </h1>
            <p className="text-neutral-600">
              {isJoining ? 'Join an existing family group' : 'Stay organized together'}
            </p>
          </div>
          
          <div className="flex rounded-xl p-1 bg-white/60 border border-white/50 backdrop-blur mb-4">
            <button 
              type="button"
              className={`flex-1 btn ${mode === 'login' ? 'bg-gradient-to-r from-fuchsia-500 via-brand-500 to-sky-500 text-white' : 'btn-ghost'}`} 
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button 
              type="button"
              className={`flex-1 btn ${mode === 'register' ? 'bg-gradient-to-r from-fuchsia-500 via-brand-500 to-sky-500 text-white' : 'btn-ghost'}`} 
              onClick={() => setMode('register')}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
                placeholder="you@example.com"
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength="6"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
                placeholder="••••••••"
              />
            </div>

            {/* Registration Fields */}
            {mode === 'register' && (
              <>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="familyName" className="block text-sm font-medium text-gray-700">
                    Family Name
                  </label>
                  <input
                    id="familyName"
                    name="familyName"
                    type="text"
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
                    placeholder="Smith Family"
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                    Role
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
                  >
                    <option value="admin">Admin (Parent)</option>
                    <option value="member">Family Member</option>
                  </select>
                </div>

                {role === 'member' && (
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isJoining"
                      checked={isJoining}
                      onChange={(e) => {
                        setIsJoining(e.target.checked);
                        if (!e.target.checked) {
                          setRoomCode('');
                        }
                      }}
                      className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
                    />
                    <label htmlFor="isJoining" className="text-sm text-gray-700">
                      Join existing family
                    </label>
                  </div>
                )}

                {isJoining && (
                  <div>
                    <label htmlFor="roomCode" className="block text-sm font-medium text-gray-700">
                      Family Code
                    </label>
                    <input
                      id="roomCode"
                      name="roomCode"
                      type="text"
                      value={roomCode}
                      onChange={(e) => setRoomCode(e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
                      placeholder="Enter family code"
                      required={isJoining}
                    />
                  </div>
                )}
              </>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-fuchsia-500 via-brand-500 to-sky-500 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {mode === 'login' ? 'Signing in...' : 'Creating account...'}
                  </>
                ) : mode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </div>

            <div className="text-center text-sm text-gray-600">
              {mode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="font-medium text-brand-600 hover:text-brand-500 focus:outline-none"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="font-medium text-brand-600 hover:text-brand-500 focus:outline-none"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
