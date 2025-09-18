import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDX82nwSGwHgJ8t8wWc389lBf8yBXl3PM4",
  authDomain: "musclecode-1b2b1.firebaseapp.com",
  projectId: "musclecode-1b2b1",
  storageBucket: "musclecode-1b2b1.firebasestorage.app",
  messagingSenderId: "215430015080",
  appId: "1:215430015080:web:56f13ae18ef1fb28de73dd"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);