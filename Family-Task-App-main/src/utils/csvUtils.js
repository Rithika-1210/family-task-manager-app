import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.csv');

// Ensure data directory exists
const ensureDataDirectory = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    const headers = 'id,name,email,password,role,roomCode,createdAt\n';
    fs.writeFileSync(USERS_FILE, headers);
  }
};

export const saveUserToCSV = (userData) => {
  try {
    ensureDataDirectory();
    const csvLine = `
${userData.id},${userData.name},${userData.email},${userData.password},${userData.role},${userData.roomCode},${new Date().toISOString()}`;
    fs.appendFileSync(USERS_FILE, csvLine);
    return true;
  } catch (error) {
    console.error('Error saving user to CSV:', error);
    return false;
  }
};

export const findUserInCSV = (email) => {
  try {
    ensureDataDirectory();
    if (!fs.existsSync(USERS_FILE)) return null;
    
    const fileContent = fs.readFileSync(USERS_FILE, 'utf8');
    const lines = fileContent.trim().split('\n');
    const headers = lines[0].split(',');
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      const user = {};
      headers.forEach((header, index) => {
        user[header] = values[index];
      });
      
      if (user.email === email) {
        return user;
      }
    }
    return null;
  } catch (error) {
    console.error('Error finding user in CSV:', error);
    return null;
  }
};

export const generateRoomCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};
