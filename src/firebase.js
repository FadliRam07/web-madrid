import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence } from 'firebase/auth';

// 🔑 PENTING: Validasi Firebase config sebelum initialize
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// 🔑 PENTING: Check if config is valid
let app;
let auth;
let googleProvider;

try {
  // Validate config
  if (!firebaseConfig.apiKey || !firebaseConfig.authDomain) {
    console.error('❌ Firebase configuration is missing!');
    console.error('Environment variables:', {
      apiKey: !!import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: !!import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: !!import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: !!import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: !!import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: !!import.meta.env.VITE_FIREBASE_APP_ID
    });
    throw new Error('Firebase configuration is incomplete');
  }

  // Initialize Firebase
  app = initializeApp(firebaseConfig);
  console.log('✅ Firebase initialized successfully');

  // 🔑 PENTING: Set persistence BEFORE getting auth
  auth = getAuth(app);
  
  // Set persistence immediately
  setPersistence(auth, browserLocalPersistence)
    .then(() => {
      console.log('✅ Auth persistence set to LOCAL');
    })
    .catch((error) => {
      console.error('❌ Failed to set auth persistence:', error);
    });

  googleProvider = new GoogleAuthProvider();
  console.log('✅ Google Auth Provider initialized');

} catch (error) {
  console.error('🔥 Firebase initialization error:', error);
  
  // Create mock auth for development/testing
  if (import.meta.env.DEV) {
    console.warn('⚠️ Using mock Firebase auth for development');
    auth = {
      currentUser: null,
      onAuthStateChanged: (callback) => {
        callback(null);
        return () => {};
      },
      signOut: async () => {},
      signInWithPopup: async () => {
        throw new Error('Mock auth - not implemented');
      }
    };
    googleProvider = {};
  } else {
    // In production, throw error to show error screen
    throw error;
  }
}

export { app, auth, googleProvider };