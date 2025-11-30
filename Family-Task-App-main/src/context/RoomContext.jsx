import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const RoomContext = createContext();

// Demo room configuration with family members
// Generate a consistent room code for demo purposes
const DEMO_ROOM_CODE = 'FAM' + Math.floor(1000 + Math.random() * 9000);

const DEMO_ROOM = {
  id: 'family-room-123',
  name: 'Our Family',
  code: DEMO_ROOM_CODE,
  createdBy: '1', // Prabhakaran's ID
  tasks: [
    {
      id: 'task-1',
      title: 'Buy groceries',
      assignee: '3', // Harini
      assignedBy: '1', // Prabhakaran
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
      status: 'pending',
      createdAt: new Date().toISOString()
    },
    {
      id: 'task-2',
      title: 'Clean the living room',
      assignee: '4', // Yaazhin
      assignedBy: '2', // Prema
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 day from now
      status: 'in-progress',
      createdAt: new Date().toISOString()
    }
  ],
  members: [
    {
      userId: '1',
      name: 'Prabhakaran',
      email: 'prabhakaran@family.com',
      role: 'parent',
      avatar: '👨',
      initials: 'PR',
      joinedAt: new Date().toISOString()
    },
    {
      userId: '2',
      name: 'Prema',
      email: 'prema@family.com',
      role: 'parent',
      avatar: '👩',
      initials: 'PR',
      joinedAt: new Date().toISOString()
    },
    {
      userId: '3',
      name: 'Harini',
      email: 'harini@family.com',
      role: 'child',
      avatar: '👧',
      initials: 'HA',
      joinedAt: new Date().toISOString()
    },
    {
      userId: '4',
      name: 'Yaazhin',
      email: 'yaazhin@family.com',
      role: 'child',
      avatar: '👦',
      initials: 'YA',
      joinedAt: new Date().toISOString()
    }
  ],
  createdAt: new Date().toISOString()
};

// Load tasks from localStorage or use demo tasks
const loadTasks = () => {
  try {
    const savedTasks = localStorage.getItem('family_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [...DEMO_ROOM.tasks];
  } catch (error) {
    console.error('Error loading tasks:', error);
    return [...DEMO_ROOM.tasks];
  }
};

export function RoomProvider({ children }) {
  const [state, setState] = useState(() => ({
    roomId: DEMO_ROOM.id,
    roomCode: DEMO_ROOM.code,
    inRoom: true,
    isAdmin: true,
    members: [...DEMO_ROOM.members],
    tasks: loadTasks(),
    roomData: {
      name: DEMO_ROOM.name,
      createdAt: DEMO_ROOM.createdAt,
      createdBy: DEMO_ROOM.createdBy
    },
    loading: false,
    error: null
  }));
  
  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('family_tasks', JSON.stringify(state.tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }, [state.tasks]);

  // Join an existing room
  const handleJoinRoom = useCallback(async (roomCode, user) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      if (roomCode !== DEMO_ROOM.code) {
        throw new Error('Room not found. Please use code: DEMO123');
      }
      
      // Create a copy of the room and members
      const room = { ...DEMO_ROOM, members: [...DEMO_ROOM.members] };
      
      // Add the user to the room if not already a member
      const isMember = room.members.some(member => member.userId === user.id);
      if (!isMember) {
        room.members.push({
          userId: user.id,
          name: user.name,
          email: user.email,
          role: 'member',
          joinedAt: new Date().toISOString()
        });
      }
      
      setState({
        roomId: room.id,
        roomCode: room.code,
        inRoom: true,
        isAdmin: room.createdBy === user.id,
        members: room.members,
        roomData: {
          name: room.name,
          createdAt: room.createdAt,
          createdBy: room.createdBy
        },
        loading: false,
        error: null
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error joining room:', error);
      return { 
        success: false, 
        error: 'Failed to join room. Please use room code: DEMO123' 
      };
    }
  }, []);

  // Leave the current room
  const handleLeaveRoom = useCallback(() => {
    setState(prev => ({
      ...prev,
      inRoom: false,
      isAdmin: false,
      members: []
    }));
  }, []);

  // Create a new room (not used in demo)
  const handleCreateRoom = useCallback(() => {
    return { 
      success: false, 
      error: 'Creating new rooms is disabled in demo mode' 
    };
  }, []);

  // Add a new task
  const addTask = useCallback((taskData) => {
    const newTask = {
      id: `task-${uuidv4()}`,
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setState(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask]
    }));
    
    return { success: true, task: newTask };
  }, []);
  
  // Update task status
  const updateTaskStatus = useCallback((taskId, status) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(task => 
        task.id === taskId ? { ...task, status } : task
      )
    }));
    
    return { success: true };
  }, []);
  
  // Get tasks assigned to a user
  const getUserTasks = useCallback((userId) => {
    return state.tasks.filter(task => task.assignee === userId);
  }, [state.tasks]);
  
  // Get all tasks in the room
  const getAllTasks = useCallback(() => {
    return [...state.tasks];
  }, [state.tasks]);

  const value = useMemo(() => ({
    ...state,
    createRoom: handleCreateRoom,
    joinRoom: handleJoinRoom,
    leaveRoom: handleLeaveRoom,
    addTask,
    updateTaskStatus,
    getUserTasks,
    getAllTasks,
    refreshRoom: () => Promise.resolve(state)
  }), [
    state, 
    handleCreateRoom, 
    handleJoinRoom, 
    handleLeaveRoom, 
    addTask, 
    updateTaskStatus, 
    getUserTasks, 
    getAllTasks
  ]);
  
  return (
    <RoomContext.Provider value={value}>
      {children}
    </RoomContext.Provider>
  );
}

export function useRoom() {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRoom must be used within a RoomProvider');
  }
  return context;
}
