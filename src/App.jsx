import { useState, useEffect, createContext, useContext } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './components/HomePage'
import PlayersPage from './components/PlayersPage'
import HistoryPage from './components/HistoryPage'
import LoginScreen from './components/auth/LoginScreen'
import LoadingScreen from './components/auth/LoadingScreen'

// Theme Context
const ThemeContext = createContext()
export const useTheme = () => useContext(ThemeContext)

function App() {
  const [authState, setAuthState] = useState('checking') // checking, unauthenticated, authenticated
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('home')
  const [theme, setTheme] = useState(() => localStorage.getItem('rm_theme') || 'dark')

  // Persist theme
  useEffect(() => {
    localStorage.setItem('rm_theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Check auth state on mount
  useEffect(() => {
    console.log("🔍 Checking initial auth state...")
    
    if (auth.currentUser) {
      console.log("✅ User already signed in:", auth.currentUser.email)
      const userData = {
        uid: auth.currentUser.uid,
        name: auth.currentUser.displayName || auth.currentUser.email.split('@')[0],
        email: auth.currentUser.email,
        avatar: auth.currentUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(auth.currentUser.displayName || 'User')}&background=003e7e&color=fff`
      }
      setUser(userData)
      localStorage.setItem('rm_fanbase_user', JSON.stringify(userData))
      setAuthState('authenticated')
    } else {
      console.log("❌ No user signed in initially")
      setAuthState('unauthenticated')
    }

    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      console.log("🔄 Auth state changed:", firebaseUser ? "LOGGED IN" : "LOGGED OUT")
      
      if (firebaseUser) {
        const userData = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
          email: firebaseUser.email,
          avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.displayName || 'User')}&background=003e7e&color=fff`
        }
        setUser(userData)
        localStorage.setItem('rm_fanbase_user', JSON.stringify(userData))
        setAuthState('authenticated')
      } else {
        setUser(null)
        localStorage.removeItem('rm_fanbase_user')
        setAuthState('unauthenticated')
      }
    })

    return () => unsubscribe()
  }, [])

  // Navigation handler
  const navigateTo = (page) => {
    console.log(`🧭 Navigating to: ${page}`)
    setCurrentPage(page)
    window.history.pushState(null, '', `#${page}`)
    
    if (page !== 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Hash change listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home'
      console.log(`🔄 Hash changed to: ${hash}`)
      
      // Only update currentPage if auth is ready
      if (authState === 'authenticated' && user) {
        setCurrentPage(hash)
      } else if (hash === 'home') {
        // If not authenticated, keep on home/login
        setCurrentPage('home')
      }
    }
    
    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()
    
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [authState, user])

  // Logout handler
  const handleLogout = async () => {
    try {
      await signOut(auth)
      // State will update via onAuthStateChanged
    } catch (err) {
      console.error("Logout error:", err)
    }
  }

  // Theme toggle
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark')

  // Theme values
  const themeValues = {
    bgPrimary: theme === 'dark' ? 'bg-madridBlack' : 'bg-white',
    bgSecondary: theme === 'dark' ? 'bg-madridDark' : 'bg-gray-50',
    textPrimary: theme === 'dark' ? 'text-white' : 'text-gray-900',
    textSecondary: theme === 'dark' ? 'text-gray-300' : 'text-gray-700',
    borderPrimary: theme === 'dark' ? 'border-madridGold/30' : 'border-gray-200',
    cardBg: theme === 'dark' ? 'bg-madridDark' : 'bg-white',
    headerBg: theme === 'dark' ? 'bg-madridDark/95' : 'bg-white/95',
    footerBg: theme === 'dark' ? 'bg-madridDark' : 'bg-gray-100',
  }

  // Render logic
  console.log(`📊 Render: authState=${authState}, user=${user?.email || 'null'}, page=${currentPage}`)

  if (authState === 'checking') {
    return <LoadingScreen theme={theme} />
  }
  
  if (authState === 'unauthenticated') {
    return <LoginScreen />
  }
  
  if (authState === 'authenticated' && user) {
    return (
      <ThemeContext.Provider value={{ theme, toggleTheme, themeValues }}>
        <div className={`min-h-screen flex flex-col font-body transition-colors duration-300 ${themeValues.bgPrimary}`}>
          <Header 
            user={user} 
            onLogout={handleLogout} 
            currentPage={currentPage}
            onNavigate={navigateTo}
          />
          
          <main className="flex-grow">
            {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
            {currentPage === 'players' && <PlayersPage />}
            {currentPage === 'history' && <HistoryPage />}
          </main>
          
          <Footer />
        </div>
      </ThemeContext.Provider>
    )
  }

  return <LoadingScreen theme={theme} />
}

export default App