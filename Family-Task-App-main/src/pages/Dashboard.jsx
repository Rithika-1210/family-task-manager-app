import { UsersIcon, HomeIcon, UserGroupIcon, DocumentDuplicateIcon, CheckCircleIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, subtleHover } from '../utils/motion';
import { useRoom } from '../context/RoomContext';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';

// Mock family data - in a real app, this would come from your backend
const FAMILY_MEMBERS = [
  {
    id: '1',
    name: 'Prabhakaran',
    email: 'prabhakaran@family.com',
    role: 'Parent',
    avatar: '👨',
    tasksCompleted: 24,
    activeTasks: 3,
    lastActive: '2 hours ago'
  },
  {
    id: '2',
    name: 'Prema',
    email: 'prema@family.com',
    role: 'Parent',
    avatar: '👩',
    tasksCompleted: 18,
    activeTasks: 2,
    lastActive: '1 hour ago'
  },
  {
    id: '3',
    name: 'Harini',
    email: 'harini@family.com',
    role: 'Child',
    avatar: '👧',
    tasksCompleted: 12,
    activeTasks: 4,
    lastActive: '30 minutes ago'
  },
  {
    id: '4',
    name: 'Yaazhin',
    email: 'yaazhin@family.com',
    role: 'Child',
    avatar: '👦',
    tasksCompleted: 8,
    activeTasks: 3,
    lastActive: 'Just now'
  }
];

export default function Dashboard() {
  const { roomData = {}, roomCode, isAdmin } = useRoom();
  const { user } = useAuth();
  const [familyMembers, setFamilyMembers] = useState(FAMILY_MEMBERS);
  
  // Calculate totals for stats
  const totalTasks = familyMembers.reduce((sum, member) => sum + member.tasksCompleted + member.activeTasks, 0);
  const completedTasks = familyMembers.reduce((sum, member) => sum + member.tasksCompleted, 0);
  const activeTasks = familyMembers.reduce((sum, member) => sum + member.activeTasks, 0);

  // Get user initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Get user status color based on last active time
  const getStatusColor = (lastActive) => {
    if (lastActive === 'Just now' || lastActive.includes('minute')) return 'bg-green-500';
    if (lastActive.includes('hour')) return 'bg-amber-500';
    return 'bg-gray-400';
  };

  if (!roomData) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fuchsia-500 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading family information...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div className="space-y-8" initial="initial" animate="animate">
      {/* Header with room info */}
      <motion.div className="flex flex-col md:flex-row md:items-center justify-between gap-4" variants={fadeInUp}>
        <div>
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">
            {roomData.name || 'Family Dashboard'}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300">
            {isAdmin ? 'You are the admin of this family' : `Member of ${roomData.name || 'the family'}`}
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-white/50 dark:bg-neutral-800/50 p-3 rounded-lg border border-neutral-200 dark:border-neutral-700">
          <div className="bg-fuchsia-100 dark:bg-fuchsia-900/30 p-2 rounded-lg">
            <HomeIcon className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" />
          </div>
          <div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Family Code</p>
            <p className="font-mono font-bold text-lg">{roomCode}</p>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" variants={staggerContainer(0.08, 0.02)}>
        {/* Family Members Card */}
        <motion.div 
          className="card p-4 flex items-center gap-4" 
          variants={fadeInUp}
          whileHover={subtleHover.whileHover}
          transition={subtleHover.transition}
        >
          <div className="p-3 rounded-full bg-fuchsia-100 dark:bg-fuchsia-900/30">
            <UsersIcon className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Family Members</p>
            <p className="text-2xl font-bold">{familyMembers.length}</p>
          </div>
        </motion.div>

        {/* Active Tasks Card */}
        <motion.div 
          className="card p-4 flex items-center gap-4"
          variants={fadeInUp}
          whileHover={subtleHover.whileHover}
          transition={subtleHover.transition}
        >
          <div className="p-3 rounded-full bg-sky-100 dark:bg-sky-900/30">
            <UserGroupIcon className="w-6 h-6 text-sky-600 dark:text-sky-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Active Tasks</p>
            <p className="text-2xl font-bold">{activeTasks}</p>
          </div>
        </motion.div>

        <motion.div 
          className="card p-4 flex items-center gap-4"
          variants={fadeInUp}
          whileHover={subtleHover.whileHover} 
          transition={subtleHover.transition}
        >
          <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
            <CheckCircleIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Completed</p>
            <p className="text-2xl font-bold">{completedTasks}</p>
          </div>
        </motion.div>

        {/* Total Tasks Card */}
        <motion.div 
          className="card p-4 flex items-center gap-4"
          variants={fadeInUp}
          whileHover={subtleHover.whileHover} 
          transition={subtleHover.transition}
        >
          <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/30">
            <DocumentDuplicateIcon className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Tasks</p>
            <p className="text-2xl font-bold">{totalTasks}</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Family Members Section */}
      <motion.section className="space-y-4" variants={fadeInUp}>
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Family Members</h3>
          {isAdmin && (
            <button 
              className="btn btn-sm btn-primary"
              onClick={() => {}}
            >
              Manage Family
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          {familyMembers.map((member) => (
            <motion.div 
              key={member.id} 
              className={`card p-4 flex items-start gap-4 ${
                member.id === user?.id ? 'ring-2 ring-fuchsia-500/30' : ''
              }`}
              variants={fadeInUp}
              whileHover={{
                y: -2,
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-fuchsia-500 to-blue-500 flex items-center justify-center text-2xl">
                  {member.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-neutral-800 ${getStatusColor(member.lastActive)}`}></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-lg">
                    {member.name}
                    {member.id === user?.id && ' (You)'}
                  </p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    member.role === 'Parent' 
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' 
                      : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                  }`}>
                    {member.role}
                  </span>
                </div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{member.email}</p>
                
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-neutral-100 dark:bg-neutral-800/50 rounded-lg p-2 text-center">
                    <div className="font-medium">{member.activeTasks}</div>
                    <div className="text-neutral-500 dark:text-neutral-400">Active</div>
                  </div>
                  <div className="bg-neutral-100 dark:bg-neutral-800/50 rounded-lg p-2 text-center">
                    <div className="font-medium">{member.tasksCompleted}</div>
                    <div className="text-neutral-500 dark:text-neutral-400">Completed</div>
                  </div>
                </div>
                
                <div className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 flex items-center">
                  <span className={`w-2 h-2 rounded-full ${getStatusColor(member.lastActive)} mr-1`}></span>
                  Last active {member.lastActive}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Recent Activity */}
      <motion.section className="space-y-4" variants={fadeInUp}>
        <h3 className="text-xl font-semibold">Recent Activity</h3>
        <div className="card p-4">
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800 last:border-0 last:pb-0 last:mb-0">
                <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">
                  <UserCircleIcon className="w-5 h-5 text-neutral-400" />
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-medium">John Doe</span> completed the task <span className="font-medium">"Buy groceries"</span>
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
