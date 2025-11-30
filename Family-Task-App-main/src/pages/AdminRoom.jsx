import { useRoom } from '../context/RoomContext'
import { useEffect, useMemo, useState, useCallback } from 'react'
import QRCode from 'qrcode'
import { addFamilyMember, getFamilyMembers, deleteFamilyMember, addTask, getTasksByRoom, updateTaskStatus, deleteTask, subscribeToRoomUpdates } from '../services/familyService'
export default function AdminRoom() {
  const { state, approveUser } = useRoom()
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Member' })
  const [familyMembers, setFamilyMembers] = useState([])
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState({ title: '', assignedTo: '', dueDate: '' })
  const [loading, setLoading] = useState(false)
  const hasPending = state.pendingQueue && state.pendingQueue.length > 0
  const inviteLink = useMemo(() => state.roomCode ? `${window.location.origin}/join?code=${encodeURIComponent(state.roomCode)}` : '', [state.roomCode])
  const [qr, setQr] = useState('')
  // Load family members and tasks when room code changes
  useEffect(() => {
    if (!state.roomCode) return
    
    // Generate QR code
    QRCode.toDataURL(inviteLink, { margin: 1, width: 180 }).then(setQr).catch(()=>setQr(''))
    
    // Load family members
    const loadFamilyMembers = async () => {
      try {
        setLoading(true)
        const members = await getFamilyMembers(state.roomCode)
        setFamilyMembers(members)
      } catch (error) {
        console.error('Error loading family members:', error)
      } finally {
        setLoading(false)
      }
    }
    
    // Set up real-time subscription to tasks
    const unsubscribe = subscribeToRoomUpdates(state.roomCode, (updatedTasks) => {
      setTasks(updatedTasks)
    })
    
    loadFamilyMembers()
    
    // Cleanup subscription on unmount
    return () => unsubscribe()
  }, [inviteLink, state.roomCode])
  
  // Handle adding a new family member
  const handleAddMember = async (e) => {
    e.preventDefault()
    if (!newMember.name || !newMember.email || !state.roomCode) return
    
    try {
      setLoading(true)
      await addFamilyMember({
        ...newMember,
        roomId: state.roomCode,
        createdAt: new Date().toISOString()
      })
      // Refresh the members list
      const updatedMembers = await getFamilyMembers(state.roomCode)
      setFamilyMembers(updatedMembers)
      setNewMember({ name: '', email: '', role: 'Member' })
    } catch (error) {
      console.error('Error adding family member:', error)
    } finally {
      setLoading(false)
    }
  }
  
  // Handle adding a new task
  const handleAddTask = async (e) => {
    e.preventDefault()
    if (!newTask.title || !newTask.assignedTo || !state.roomCode) return
    
    try {
      setLoading(true)
      await addTask({
        ...newTask,
        roomId: state.roomCode,
        status: 'pending',
        createdAt: new Date().toISOString()
      })
      setNewTask({ title: '', assignedTo: '', dueDate: '' })
    } catch (error) {
      console.error('Error adding task:', error)
    } finally {
      setLoading(false)
    }
  }
  
  // Handle task status update
  const handleTaskStatusChange = async (taskId, newStatus) => {
    try {
      setLoading(true)
      await updateTaskStatus(taskId, newStatus)
    } catch (error) {
      console.error('Error updating task status:', error)
    } finally {
      setLoading(false)
    }
  }
  
  // Handle deleting a task
  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return
    
    try {
      setLoading(true)
      await deleteTask(taskId)
    } catch (error) {
      console.error('Error deleting task:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black" />
      <div className="relative min-h-[70vh] flex items-center justify-center p-6">
        <div className="card w-full max-w-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">Admin Approval</h1>
            <div className="text-sm text-neutral-600 dark:text-neutral-300">Room: <span className="font-semibold">{state.roomCode || '—'}</span></div>
          </div>
          {!hasPending && (
            <div className="text-neutral-600 dark:text-neutral-300">No pending requests right now.</div>
          )}
          {hasPending && (
            <ul className="space-y-3">
              {state.pendingQueue.map(u => (
                <li key={u.id} className="card p-4 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{u.name}</div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">{u.email}</div>
                  </div>
                  <button className="btn-primary" onClick={() => approveUser(u.id)}>Approve</button>
                </li>
              ))}
            </ul>
          )}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card p-4">
              <h3 className="font-semibold mb-2">Add Family Member</h3>
              <form className="space-y-3" onSubmit={handleAddMember}>
                <div>
                  <label className="label">Full Name</label>
                  <input className="input w-full" value={newMember.name} onChange={e=>setNewMember(m=>({...m,name:e.target.value}))} placeholder="e.g., Maria Johnson" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input className="input w-full" type="email" value={newMember.email} onChange={e=>setNewMember(m=>({...m,email:e.target.value}))} placeholder="maria@example.com" />
                </div>
                <div>
                  <label className="label">Role</label>
                  <select className="input" value={newMember.role} onChange={e=>setNewMember(m=>({...m,role:e.target.value}))}>
                    <option>Mom</option>
                    <option>Dad</option>
                    <option>Son</option>
                    <option>Daughter</option>
                    <option>Member</option>
                  </select>
                </div>
                <div className="flex justify-end"><button className="btn-primary">Add</button></div>
              </form>
            </div>
            <div className="card p-4">
              <h3 className="font-semibold mb-2">Current Members ({familyMembers.length})</h3>
              {loading ? (
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Loading members...</div>
              ) : familyMembers.length === 0 ? (
                <div className="text-sm text-neutral-600 dark:text-neutral-400">No members yet.</div>
              ) : (
                <ul className="space-y-2">
                  {familyMembers.map(member => (
                    <li key={member.id} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-slate-800 rounded">
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-xs text-neutral-500">{member.role}</div>
                      </div>
                      <div className="text-xs text-neutral-500">{member.email}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          {/* Tasks Section */}
          <div className="mt-6 card p-4">
            <h3 className="font-semibold mb-4">Manage Tasks</h3>
            
            {/* Add Task Form */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
              <h4 className="font-medium mb-3">Add New Task</h4>
              <form onSubmit={handleAddTask} className="space-y-3">
                <div>
                  <label className="label">Task Title</label>
                  <input 
                    className="input w-full" 
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    placeholder="e.g., Take out the trash"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Assign To</label>
                    <select 
                      className="input w-full" 
                      value={newTask.assignedTo}
                      onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})}
                      required
                    >
                      <option value="">Select Member</option>
                      {familyMembers.map(member => (
                        <option key={member.id} value={member.id}>
                          {member.name} ({member.role})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Due Date</label>
                    <input 
                      type="date" 
                      className="input w-full" 
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Task'}
                  </button>
                </div>
              </form>
            </div>
            
            {/* Tasks List */}
            <div>
              <h4 className="font-medium mb-3">Current Tasks</h4>
              {loading && tasks.length === 0 ? (
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Loading tasks...</div>
              ) : tasks.length === 0 ? (
                <div className="text-sm text-neutral-600 dark:text-neutral-400">No tasks yet. Add one above!</div>
              ) : (
                <div className="space-y-3">
                  {tasks.map(task => {
                    const assignedTo = familyMembers.find(m => m.id === task.assignedTo) || { name: 'Unknown', role: 'Member' }
                    return (
                      <div key={task.id} className="card p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-medium">{task.title}</div>
                            <div className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                              Assigned to: {assignedTo.name} ({assignedTo.role})
                            </div>
                            {task.dueDate && (
                              <div className="text-xs text-neutral-500 mt-1">
                                Due: {new Date(task.dueDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <select 
                              className="text-xs p-1 border rounded bg-white dark:bg-slate-800"
                              value={task.status}
                              onChange={(e) => handleTaskStatusChange(task.id, e.target.value)}
                            >
                              <option value="pending">Pending</option>
                              <option value="in-progress">In Progress</option>
                              <option value="completed">Completed</option>
                            </select>
                            <button 
                              onClick={() => handleDeleteTask(task.id)}
                              className="text-red-500 hover:text-red-700 text-sm"
                              title="Delete task"
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
          
          {/* Invite Section */}
          <div className="mt-6 card p-4">
            <h3 className="font-semibold mb-2">Invite Family Members</h3>
            <div className="flex items-center gap-3 flex-wrap">
              <code className="px-2 py-1 rounded bg-white/60 dark:bg-slate-800/60">{state.roomCode || '—'}</code>
              {inviteLink && (
                <button 
                  className="btn-ghost" 
                  onClick={() => {
                    navigator.clipboard.writeText(inviteLink)
                    alert('Invite link copied to clipboard!')
                  }}
                >
                  Copy Invite Link
                </button>
              )}
            </div>
            {qr && (
              <div className="mt-4 flex flex-col items-center">
                <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">Scan to join</div>
                <img src={qr} alt="Room QR" className="w-36 h-36 border rounded p-2 bg-white"/>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
