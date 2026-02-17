import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,

)

console.log("⚽ Real Madrid Fanbase App Starting...");
console.log("Environment:", import.meta.env.MODE);
console.log("Firebase API Key present:", !!import.meta.env.VITE_FIREBASE_API_KEY);