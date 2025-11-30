const generateRoomCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@example.com',
    password: 'password',
    name: 'Admin User',
    role: 'admin',
    roomCode: 'ADMIN123'
  },
  {
    id: '2',
    email: 'user@example.com',
    password: 'password',
    name: 'Regular User',
    role: 'member',
    roomCode: 'FAMILY123'
  }
];

export const login = async (email, password) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Find user in mock data
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // Set user in localStorage
    localStorage.setItem('user', JSON.stringify(user));
    return { success: true, user };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: error.message };
  }
};

export const findUserByEmail = async (email) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Find user in mock data
    const user = MOCK_USERS.find(u => u.email === email);
    return user || null;
  } catch (error) {
    console.error('Error finding user by email:', error);
    return null;
  }
};

// Alias for createUser to maintain backward compatibility
export const register = async (userData) => {
  return createUser(userData);
};

export const createUser = async (userData) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check if user already exists
    if (MOCK_USERS.some(u => u.email === userData.email)) {
      throw new Error('User with this email already exists');
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email: userData.email,
      password: userData.password,
      name: userData.name,
      role: userData.role || 'member',
      roomCode: userData.roomCode || `FAM${generateRoomCode()}`,
      familyName: userData.familyName || `${userData.name}'s Family`
    };
    
    // In a real app, this would be saved to a database
    MOCK_USERS.push(newUser);
    
    // Log the user in
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return { 
      success: true, 
      user: newUser,
      room: {
        id: 'room_' + Date.now(),
        name: userData.familyName || 'Family Room',
        code: newUser.roomCode
      }
    };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
};

export const createRoom = async (roomData, userId) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const code = roomData.code || generateRoomCode();
    const newRoom = {
      id: 'room_' + Date.now(),
      name: roomData.name || 'Family Room',
      code,
      members: [userId],
      createdAt: new Date().toISOString()
    };
    
    // In a real app, this would be saved to a database
    return { success: true, room: newRoom };
  } catch (error) {
    console.error('Error creating room:', error);
    return { success: false, error: error.message };
  }
};

export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null;
  
  const user = localStorage.getItem('user');
  if (!user) return null;
  
  try {
    return JSON.parse(user);
  } catch (e) {
    console.error('Error parsing user from localStorage:', e);
    return null;
  }
};

export const setCurrentUser = (user) => {
  if (typeof window === 'undefined') return;
  
  try {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  } catch (e) {
    console.error('Error saving user to localStorage:', e);
  }
};

export const logout = async () => {
  try {
    localStorage.removeItem('user');
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: error.message };
  }
};
