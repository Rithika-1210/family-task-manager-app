export const currentUser = { id: 'u1', name: 'Alex Johnson', role: 'Dad', initials: 'AJ' }

export const family = [
  currentUser,
  { id: 'u2', name: 'Maria Johnson', role: 'Mom', initials: 'MJ' },
  { id: 'u3', name: 'Ethan Johnson', role: 'Son', initials: 'EJ' },
  { id: 'u4', name: 'Lily Johnson', role: 'Daughter', initials: 'LJ' },
]

export const tasksAssignedToYou = [
  { id: 't1', title: 'Pick up groceries', description: 'Milk, eggs, bread, fruit', due: 'Today 6:00 PM', status: 'Pending' },
  { id: 't2', title: 'Pay electricity bill', description: 'Before due date', due: 'Tomorrow 10:00 AM', status: 'Done' },
  { id: 't3', title: 'Fix the sink', description: 'Call the plumber if needed', due: 'Fri 5:00 PM', status: 'Pending' },
]

export const tasksYouAssigned = [
  { id: 'ta1', title: 'Math homework', description: 'Complete chapters 3 and 4', assignee: 'Ethan', status: 'Pending' },
  { id: 'ta2', title: 'Water the plants', description: 'Backyard and balcony', assignee: 'Lily', status: 'Done' },
]

export const recentMeals = [
  { id: 'm1', name: 'Grilled Chicken Salad', when: 'Yesterday', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop' },
  { id: 'm2', name: 'Pasta Arrabbiata', when: '2 days ago', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop' },
  { id: 'm3', name: 'Veggie Stir-fry', when: '3 days ago', image: 'https://images.unsplash.com/photo-1505575972945-290b2e2133f5?q=80&w=1200&auto=format&fit=crop' },
]

export const mealSuggestions = [
  'Chicken Tacos with Salsa',
  'Creamy Mushroom Pasta',
  'Tofu Buddha Bowl',
]
