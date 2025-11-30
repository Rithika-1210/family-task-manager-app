import { createContext, useContext, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

// Family members data with shared family code
const FAMILY_CODE = 'FAM' + Math.floor(1000 + Math.random() * 9000); // Generates FAM followed by 4 random digits

const MOCK_USERS = [
  {
    id: '1',
    email: 'prabhakaran@family.com',
    password: 'prabha123',
    name: 'Prabhakaran',
    role: 'parent',
    roomCode: FAMILY_CODE,
    avatar: '👨'
  },
  {
    id: '2',
    email: 'prema@family.com',
    password: 'prema123',
    name: 'Prema',
    role: 'parent',
    roomCode: FAMILY_CODE,
    avatar: '👩'
  },
  {
    id: '3',
    email: 'harini@family.com',
    password: 'harini123',
    name: 'Harini',
    role: 'child',
    roomCode: FAMILY_CODE,
    avatar: '👧'
  },
  {
    id: '4',
    email: 'yaazhin@family.com',
    password: 'yaazhin123',
    name: 'Yaazhin',
    role: 'child',
    roomCode: FAMILY_CODE,
    avatar: '👦'
  }
];

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Try to get user from localStorage on initial load
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Find user in mock data
      const user = MOCK_USERS.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }
      
      // Set user in state and localStorage
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message || 'Login failed. Please check your credentials.' };
    } finally {
      setLoading(false);
    }
  }, []);
  
  const register = useCallback(async (email, password, name) => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if user already exists
      if (MOCK_USERS.some(u => u.email === email)) {
        throw new Error('User already exists');
      }
      
      // Create new user
      const newUser = {
        id: uuidv4(),
        email,
        password, // In a real app, never store plain text passwords
        name,
        role: 'member',
        roomCode: `FAM${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      };
      
      // In a real app, you would send this to your backend
      MOCK_USERS.push(newUser);
      
      // Log the user in
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      
      return { success: true, user: newUser };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, []);
  
  const logout = useCallback(async () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  }, [navigate]);
  
  const updateProfile = useCallback(async (updates) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedUser = { ...user, ...updates };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error('Update profile error:', error);
      return { success: false, error: error.message };
    }
  }, [user]);
  
  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
