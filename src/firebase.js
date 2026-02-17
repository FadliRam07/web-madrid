// src/firebase.js - VERSI HARD-CODED (AMAN UNTUK DEVELOPMENT LOCAL)
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// KONFIGURASI LANGSUNG (TIDAK PERLU .env.local)
const firebaseConfig = {
  apiKey: "AIzaSyBLbEk43i28PhWcvYzrfFr8pdQv_yQ49Y8",
  authDomain: "real-madrid-fanbase.firebaseapp.com",
  projectId: "real-madrid-fanbase",
  storageBucket: "real-madrid-fanbase.firebasestorage.app",
  messagingSenderId: "513236015190",
  appId: "1:513236015190:web:149639466e2374692e03f7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

console.log("✅ Firebase initialized successfully!");