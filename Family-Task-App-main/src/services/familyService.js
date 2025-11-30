import { db } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  onSnapshot
} from 'firebase/firestore';

// Family Members Collection
const familyMembersCollection = 'familyMembers';
const tasksCollection = 'tasks';

// Family Members Functions
export const addFamilyMember = async (memberData) => {
  try {
    const docRef = await addDoc(collection(db, familyMembersCollection), {
      ...memberData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return { id: docRef.id, ...memberData };
  } catch (error) {
    console.error("Error adding family member: ", error);
    throw error;
  }
};

export const getFamilyMembers = async (roomId) => {
  try {
    const q = query(collection(db, familyMembersCollection), where("roomId", "==", roomId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting family members: ", error);
    throw error;
  }
};

export const updateFamilyMember = async (id, memberData) => {
  try {
    const memberRef = doc(db, familyMembersCollection, id);
    await updateDoc(memberRef, {
      ...memberData,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error updating family member: ", error);
    throw error;
  }
};

export const deleteFamilyMember = async (id) => {
  try {
    await deleteDoc(doc(db, familyMembersCollection, id));
  } catch (error) {
    console.error("Error deleting family member: ", error);
    throw error;
  }
};

// Tasks Functions
export const addTask = async (taskData) => {
  try {
    const docRef = await addDoc(collection(db, tasksCollection), {
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return { id: docRef.id, ...taskData };
  } catch (error) {
    console.error("Error adding task: ", error);
    throw error;
  }
};

export const getTasksByRoom = async (roomId) => {
  try {
    const q = query(collection(db, tasksCollection), where("roomId", "==", roomId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting tasks: ", error);
    throw error;
  }
};

export const getTasksByMember = async (memberId) => {
  try {
    const q = query(collection(db, tasksCollection), where("assignedTo", "==", memberId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting member tasks: ", error);
    throw error;
  }
};

export const updateTaskStatus = async (taskId, status) => {
  try {
    const taskRef = doc(db, tasksCollection, taskId);
    await updateDoc(taskRef, {
      status,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error updating task status: ", error);
    throw error;
  }
};

export const deleteTask = async (taskId) => {
  try {
    await deleteDoc(doc(db, tasksCollection, taskId));
  } catch (error) {
    console.error("Error deleting task: ", error);
    throw error;
  }
};

// Real-time updates
export const subscribeToRoomUpdates = (roomId, callback) => {
  const q = query(collection(db, tasksCollection), where("roomId", "==", roomId));
  return onSnapshot(q, (querySnapshot) => {
    const tasks = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(tasks);
  });
};
