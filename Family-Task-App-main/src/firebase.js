// Firebase App (the core Firebase SDK) is always required
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, doc, setDoc, getDoc, updateDoc, arrayUnion, query, where, getDocs } from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDcxcOBdHAyI2hZz513RwvIv0GRe2-Na3g",
  authDomain: "familytaskapp-e0fa1.firebaseapp.com",
  projectId: "familytaskapp-e0fa1",
  storageBucket: "familytaskapp-e0fa1.appspot.com", // Fixed storage bucket URL
  messagingSenderId: "40823424183",
  appId: "1:40823424183:web:34fa5487584f03f5a73932",
  measurementId: "G-SWP833TTMM"
};

// Initialize Firebase
let app;
let db;
let auth;

try {
  // Initialize only if not already initialized
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  
  // Initialize services
  db = getFirestore(app);
  auth = getAuth(app);
  
  // Initialize Analytics (optional)
  isSupported().then(yes => yes && getAnalytics(app));
  
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Firebase initialization error:', error);
  throw new Error(`Firebase initialization failed: ${error.message}`);
}

// Room management functions
const createRoom = async (roomName, creatorId, creatorName) => {
  try {
    console.log('Creating room with:', { roomName, creatorId, creatorName });
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    console.log('Generated room code:', roomCode);
    
    const roomData = {
      name: roomName,
      code: roomCode,
      createdAt: new Date().toISOString(),
      createdBy: creatorId,
      members: [{
        id: creatorId,
        name: creatorName,
        role: 'Admin',
        joinedAt: new Date().toISOString()
      }]
    };
    
    console.log('Adding room to Firestore...');
    const roomRef = await addDoc(collection(db, 'rooms'), roomData);
    console.log('Room created successfully:', roomRef.id);
    
    return { id: roomRef.id, code: roomCode };
  } catch (error) {
    console.error('Error in createRoom:', error);
    throw new Error('Failed to create room. Please try again.');
  }
};

const joinRoom = async (roomCode, userId, userName, role) => {
  // Handle demo room code
  if (roomCode === 'DEMO123') {
    // Check if demo room exists
    const demoRoomRef = doc(db, 'rooms', 'DEMO123');
    const demoRoomSnap = await getDoc(demoRoomRef);
    
    if (!demoRoomSnap.exists()) {
      // Create demo room if it doesn't exist
      await setDoc(demoRoomRef, {
        name: 'Demo Family Room',
        code: 'DEMO123',
        createdAt: new Date().toISOString(),
        createdBy: userId,
        members: [{
          id: userId,
          name: userName,
          email: 'admin@demo.com',
          role: 'Admin',
          joinedAt: new Date().toISOString()
        }]
      });
      console.log('Created demo room with code: DEMO123');
      return { id: 'DEMO123', code: 'DEMO123' };
    }
    
    // Add user to demo room if not already a member
    const roomData = demoRoomSnap.data();
    const isMember = roomData.members?.some(member => member.id === userId);
    
    if (!isMember) {
      await updateDoc(demoRoomRef, {
        members: arrayUnion({
          id: userId,
          name: userName,
          email: 'admin@demo.com',
          role: role || 'Admin',
          joinedAt: new Date().toISOString()
        })
      });
    }
    
    return { id: 'DEMO123', ...roomData };
  }
  
  // Regular room joining logic for non-demo rooms
  const q = query(collection(db, 'rooms'), where('code', '==', roomCode));
  const querySnapshot = await getDocs(q);
  
  if (querySnapshot.empty) {
    throw new Error('Room not found');
  }
  
  const roomDoc = querySnapshot.docs[0];
  const roomRef = doc(db, 'rooms', roomDoc.id);
  
  // Add user to room members
  await updateDoc(roomRef, {
    members: arrayUnion({
      id: userId,
      name: userName,
      role: role || 'Member',
      joinedAt: new Date().toISOString()
    })
  });
  
  return { id: roomDoc.id, ...roomDoc.data() };
};

const getRoomData = async (roomId) => {
  const docRef = doc(db, 'rooms', roomId);
  const docSnap = await getDoc(docRef);
  
  if (!docSnap.exists()) {
    throw new Error('Room not found');
  }
  
  return { id: docSnap.id, ...docSnap.data() };
};

export { 
  db, 
  auth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  createRoom,
  joinRoom,
  getRoomData,
  // Firestore functions
  collection,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  getDocs
};
