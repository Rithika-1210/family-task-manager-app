import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRoom } from '../context/RoomContext'

export default function RootRedirect() {
  const { user } = useAuth()
  const { state } = useRoom()

  if (!user) return <Navigate to="/" replace />
  if (state.pending) return <Navigate to="/pending" replace />
  if (!state.inRoom && !state.isAdmin) return <Navigate to="/join" replace />
  return <Navigate to="/app" replace />
}
