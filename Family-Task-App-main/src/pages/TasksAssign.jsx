import { useEffect, useMemo, useState } from 'react';
import { useRoom } from '../context/RoomContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function TasksAssign() {
  const { 
    state, 
    joinRoom, 
    addTask, 
    updateTaskStatus: updateTaskInBackend, 
    getUserTasks, 
    getAllTasks 
  } = useRoom();
  
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Join the room on component mount if not already in a room
  useEffect(() => {
    if (user?.roomCode && !state?.inRoom) {
      joinRoom(user.roomCode, user)
    }
  }, [user, state?.inRoom, joinRoom])
  
  // Use demo members if room state isn't available yet
  const members = state?.members?.length > 0 
    ? state.members 
    : [
        {
          userId: '1',
          name: 'Prabhakaran',
          email: 'prabhakaran@family.com',
          role: 'parent',
          avatar: '👨',
          initials: 'PR'
        },
        {
          userId: '2',
          name: 'Prema',
          email: 'prema@family.com',
          role: 'parent',
          avatar: '👩',
          initials: 'PR'
        },
        {
          userId: '3',
          name: 'Harini',
          email: 'harini@family.com',
          role: 'child',
          avatar: '👧',
          initials: 'HA'
        },
        {
          userId: '4',
          name: 'Yaazhin',
          email: 'yaazhin@family.com',
          role: 'child',
          avatar: '👦',
          initials: 'YA'
        }
      ]
  
  const LAST_KEY = 'fta-last-assignee';
  const lastUsed = useMemo(() => {
    try { return localStorage.getItem(LAST_KEY) || '' } catch { return '' }
  }, [])
  
  const [form, setForm] = useState(() => ({
    assignee: '',
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '',
    notes: ''
  }));
  
  const [selectedTask, setSelectedTask] = useState(null);
  const [status, setStatus] = useState('pending'); // 'pending', 'in-progress', 'completed', 'blocked'

  // Initialize form with default assignee once members are loaded
  useEffect(() => {
    if (members.length > 0 && !form.assignee) {
      const defaultAssignee = lastUsed || members[0]?.userId || '';
      setForm(prev => ({
        ...prev,
        assignee: defaultAssignee
      }));
    }
  }, [members, lastUsed, form.assignee])

  const setAssignee = (id) => setForm(f => ({ ...f, assignee: id }))
  const meId = useMemo(() => members.find(m => m.email === user?.email)?.userId, [members, user])

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.assignee) return;
    
    const taskData = {
      title: form.title,
      assignee: form.assignee,
      assignedBy: user?.id || '1',
      assignedByName: user?.name || 'You',
      dueDate: form.date || new Date().toISOString().split('T')[0],
      dueTime: form.time || '23:59',
      notes: form.notes || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const { success } = await addTask(taskData);
    
    if (success) {
      setForm({ 
        assignee: form.assignee,
        title: '',
        date: new Date().toISOString().split('T')[0],
        time: '',
        notes: ''
      });
      localStorage.setItem(LAST_KEY, form.assignee);
    }
  };

  // Get tasks assigned to the current user
  const myTasks = useMemo(() => {
    if (!user) return [];
    const currentUser = members.find(m => m.email === user.email);
    return currentUser ? getUserTasks(currentUser.userId) : [];
  }, [user, members, getUserTasks]);

  // Get all tasks and filter based on current user
  const allTasks = useMemo(() => {
    const tasks = getAllTasks();
    const currentUser = members.find(m => m.email === user?.email);
    
    // If no user is logged in or no members, return empty array
    if (!currentUser) return [];
    
    // Filter tasks to only show those assigned to the current user
    return tasks
      .filter(task => task.assignee === currentUser.userId)
      .map(task => ({
        ...task,
        assignedByName: members.find(m => m.userId === task.assignedBy)?.name || 'Unknown',
        assigneeName: members.find(m => m.userId === task.assignee)?.name || 'Unknown'
      }));
  }, [getAllTasks, members, user]);

  const isAdmin = state?.isAdmin;
  const currentUserId = members.find(m => m.email === user?.email)?.userId;

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      // Update the task status in the backend
      await updateTaskInBackend(taskId, { status: newStatus });
      
      // Update local state
      setStatus(newStatus);
      
      // Update the selected task after a short delay
      setTimeout(() => {
        setSelectedTask(prev => ({
          ...prev,
          status: newStatus,
          updatedAt: new Date().toISOString()
        }));
      }, 0);
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  // Status styles for the task cards with string keys to ensure consistency
  const statusStyles = {
    'pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    'completed': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    'blocked': 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
  };
  
  // Helper function to safely get status text
  const getStatusText = (status) => {
    const statusStr = String(status || 'pending');
    return statusStr.charAt(0).toUpperCase() + statusStr.slice(1).replace(/-/g, ' ');
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTaskInBackend(taskId, { status: newStatus });
      // Update local state
      setMyTasks(prev => 
        prev.map(task => 
          task.id === taskId ? { ...task, status: newStatus } : task
        )
      );
      // Update the selected task if it's the one being modified
      setSelectedTask(prev => prev && prev.id === taskId ? { ...prev, status: newStatus } : prev);
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 relative">
      {/* Task Assignment Form */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Assign a Task</h2>
        {members.length === 0 ? (
          <div className="text-sm text-neutral-600 dark:text-neutral-300">
            No room members found. Join or create a room first.
            <button className="btn-ghost ml-2" onClick={() => navigate('/join')}>Go to Join Room</button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="label">Assign to</label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {members.map(member => (
                <button 
                  key={member.userId} 
                  type="button" 
                  onClick={() => setAssignee(member.userId)} 
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border ${
                    form.assignee === member.userId 
                      ? 'bg-gradient-to-r from-fuchsia-500 via-brand-500 to-sky-500 text-white border-transparent' 
                      : 'bg-white/70 dark:bg-slate-800/60 border-white/60 dark:border-slate-700'
                  }`}
                >
                  <span className="relative inline-flex">
                    <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-400 to-sky-400 blur-[6px] opacity-60" />
                    <span className="relative w-7 h-7 rounded-full bg-white text-brand-700 dark:bg-white/20 dark:text-white flex items-center justify-center text-xs font-semibold border border-white/60 dark:border-white/20">
                      {member.avatar || (member.name ? member.name.charAt(0).toUpperCase() : '?')}
                    </span>
                  </span>
                  <span className="text-sm whitespace-nowrap">{member.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Task Title</label>
            <input className="input" placeholder="e.g., Buy groceries" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Date</label>
              <input type="date" className="input" value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))} />
            </div>
            <div>
              <label className="label">Time</label>
              <input type="time" className="input" value={form.time} onChange={e => setForm(f => ({...f, time: e.target.value}))} />
            </div>
          </div>

          <div>
            <label className="label">Notes</label>
            <textarea className="input min-h-[100px]" placeholder="Additional details" value={form.notes} onChange={e => setForm(f => ({...f, notes: e.target.value}))} />
          </div>

            <div className="flex justify-end">
              <button type="submit" className="btn-primary">
                Assign Task
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Task List */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">My Tasks</h2>
        {myTasks.length === 0 ? (
          <p className="text-gray-500">No tasks assigned to you yet.</p>
        ) : (
          <div className="space-y-3">
            {myTasks.map((task) => (
              <motion.div 
                key={task.id}
                className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow border border-gray-100 dark:border-slate-700 cursor-pointer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  setSelectedTask(task);
                  setStatus(task.status || 'pending');
                }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <h3 className="font-medium">{task.title}</h3>
                    {task.notes && (
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                        {task.notes}
                      </p>
                    )}
                    <div className="flex items-center mt-2 text-sm text-gray-500 dark:text-gray-400">
                      <span>Assigned by: {task.assignedByName || 'Unknown'}</span>
                      <span className="mx-2">•</span>
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <select 
                    value={task.status || 'pending'}
                    onChange={(e) => {
                      e.stopPropagation(); // Prevent the click from bubbling up to the task card
                      handleStatusChange(task.id, e.target.value);
                    }}
                    onClick={(e) => e.stopPropagation()} // Prevent the click from bubbling up
                    className={`text-sm p-1.5 rounded border ${
                      statusStyles[task.status] || statusStyles.pending
                    } border-opacity-50 cursor-pointer`}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* All Tasks Section (Admin Only) */}
      {isAdmin && (
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">All Family Tasks</h2>
          {allTasks.length === 0 ? (
            <p className="text-neutral-500 dark:text-neutral-400">No tasks have been assigned yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                    <th className="pb-2">Task</th>
                    <th className="pb-2">Assigned To</th>
                    <th className="pb-2">Assigned By</th>
                    <th className="pb-2">Due Date</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                  {allTasks.map(task => (
                    <motion.tr 
                      key={task.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="hover:bg-gray-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="py-3 pr-4">
                        <div className="font-medium">{task.title}</div>
                        {task.notes && <div className="text-sm text-gray-500 dark:text-gray-400">{task.notes}</div>}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center">
                          <span className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-200 flex items-center justify-center text-xs font-medium mr-2">
                            {members.find(m => m.userId === task.assignee)?.name?.charAt(0) || '?'}
                          </span>
                          {task.assigneeName}
                        </div>
                      </td>
                      <td className="py-3">{task.assignedByName}</td>
                      <td className="py-3">{new Date(task.dueDate).toLocaleDateString()}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          task.status === 'completed' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : task.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500'
                        }`}>
                          {task.status.replace('-', ' ')}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Task Detail Modal */}
      <AnimatePresence>
        {selectedTask && (
          <motion.div 
            className="fixed inset-0 bg-black/70 flex items-start justify-center p-4 z-50 overflow-y-auto py-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTask(null)}
          >
            <motion.div 
              className="bg-white dark:bg-slate-800 rounded-xl p-6 w-full max-w-md relative my-8 mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedTask(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                ✕
              </button>
              
              <h2 className="text-2xl font-bold mb-2">{selectedTask?.title || 'Task Details'}</h2>
              
              <div className="space-y-6 mt-4">
                <div className="bg-gray-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Description</h3>
                  <p className="text-gray-800 dark:text-gray-200">
                    {selectedTask?.notes || 'No description provided.'}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-gray-100 dark:border-slate-700">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Assigned By</h3>
                    <p className="text-sm font-medium">{selectedTask?.assignedByName || selectedTask?.assignedBy || 'Unknown'}</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-gray-100 dark:border-slate-700">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Status</h3>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      statusStyles[String(selectedTask?.status || 'pending')]
                    }`}>
                      {getStatusText(selectedTask?.status)}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-gray-100 dark:border-slate-700">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Due Date</h3>
                    <p className="text-sm font-medium">
                      {selectedTask?.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString() : 'No due date'}
                      {selectedTask?.dueTime && (
                        <span className="block text-xs text-gray-500">at {selectedTask.dueTime}</span>
                      )}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-gray-100 dark:border-slate-700">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Created</h3>
                    <p className="text-sm font-medium">
                      {selectedTask?.createdAt ? new Date(selectedTask.createdAt).toLocaleDateString() : 'Unknown'}
                    </p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Update Status</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['pending', 'in-progress', 'completed', 'blocked'].map((status) => {
                      const isActive = selectedTask?.status === status;
                      return (
                        <button
                          key={status}
                          onClick={() => {
                            if (selectedTask?.id) {
                              handleStatusChange(selectedTask.id, status);
                            }
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isActive 
                              ? 'bg-brand-500 text-white shadow-md' 
                              : 'bg-gray-50 hover:bg-gray-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-200'
                          }`}
                        >
                          {getStatusText(status)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
