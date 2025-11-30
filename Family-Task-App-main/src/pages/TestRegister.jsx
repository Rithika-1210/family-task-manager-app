import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function TestRegister() {
  const { register } = useAuth();
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleTest = async () => {
    try {
      setError(null);
      const testUser = {
        name: `Test User ${Math.floor(Math.random() * 1000)}`,
        email: `test_${Date.now()}@example.com`,
        role: 'parent',
        roomAction: 'create',
        familyName: 'Test Family'
      };
      
      console.log('Attempting to register:', testUser);
      const result = await register(testUser);
      console.log('Registration result:', result);
      setResult(result);
      
    } catch (error) {
      console.error('Test failed:', error);
      setError(error.message || 'An error occurred');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Registration Test</h1>
      <button 
        onClick={handleTest}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Test Registration
      </button>
      
      {error && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffebee', color: '#c62828', borderRadius: '4px' }}>
          <h3>Error:</h3>
          <pre>{JSON.stringify(error, null, 2)}</pre>
        </div>
      )}
      
      {result && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
          <h3>Result:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <h3>Check the database:</h3>
        <p>After clicking the button, check your Supabase dashboard to see if the user was created in the `profiles` table and a new room was created in the `rooms` table.</p>
      </div>
    </div>
  );
}
