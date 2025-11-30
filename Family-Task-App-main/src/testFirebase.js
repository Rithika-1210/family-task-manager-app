import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';

// Function to test Firebase connection
const testFirebaseConnection = async () => {
  try {
    console.log('Testing Firebase connection...');
    
    // Add a test document to the familyMembers collection
    const docRef = await addDoc(collection(db, 'familyMembers'), {
      name: 'Test User',
      email: 'test@example.com',
      role: 'Tester',
      roomId: 'test-room',
      createdAt: new Date().toISOString()
    });
    
    console.log('✅ Test successful! Document written with ID: ', docRef.id);
    console.log('✅ Check your Firestore database to see the new document.');
    
    return true;
  } catch (error) {
    console.error('❌ Error testing Firebase connection:', error);
    return false;
  }
};

// Run the test
testFirebaseConnection().then(success => {
  if (success) {
    console.log('✅ Firebase connection is working correctly!');
  } else {
    console.log('❌ There was an issue with the Firebase connection.');
  }
});
