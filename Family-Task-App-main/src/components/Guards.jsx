import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRoom } from '../context/RoomContext';

// Create a safe version of useRoom that returns a default state if context is not available
const useSafeRoom = () => {
  try {
    return useRoom();
  } catch (error) {
    console.warn('RoomContext not available, using default state');
    return { 
      state: { 
        roomId: null, 
        roomCode: null, 
        inRoom: false, 
        isAdmin: false, 
        members: [],
        roomData: null 
      },
      setState: () => {}
    };
  }
};

export function ProtectedRoute() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}

export function RoomGuard() {
  const { state } = useSafeRoom();
  const { user, loading: authLoading } = useAuth();
  
  // Add loading state check
  if (authLoading || !state) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading room data...</p>
        </div>
      </div>
    )
  }

  // For demo admin, always allow access to admin routes
  if (user?.email === 'admin@demo.com') {
    return <Outlet />;
  }
  
  // Ensure state has the required properties with safe defaults
  const safeState = {
    isAdmin: state?.isAdmin || false,
    pending: state?.pending || false,
    inRoom: state?.inRoom || false,
    ...state
  };
  
  // Check if user is an admin
  if (safeState.isAdmin) {
    return <Outlet />;
  }
  
  // Check if user is pending approval
  if (safeState.pending) {
    return <Navigate to="/pending" replace />;
  }
  
  // Check if user is in a room
  if (!safeState.inRoom) {
    return <Navigate to="/join" replace />;
  }
  
  // Default case: allow access
  return <Outlet />;
}

export function AdminGuard() {
  const { state } = useSafeRoom();
  const { user, loading: authLoading } = useAuth();
  
  // Add loading state check
  if (authLoading || !state) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading admin data...</p>
        </div>
      </div>
    );
  }
  
  // For demo admin, always allow access to admin routes
  if (user?.email === 'admin@demo.com') {
    return <Outlet />;
  }
  
  // Ensure state has the required properties with safe defaults
  const safeState = {
    isAdmin: state?.isAdmin || false,
    ...state
  };
  
  // Check if user is an admin
  if (!safeState.isAdmin) {
    return <Navigate to="/" replace />;
  }
  
  return <Outlet />;
}
