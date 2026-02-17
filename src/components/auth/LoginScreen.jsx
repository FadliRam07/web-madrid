import { useState } from 'react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../../firebase'

const LoginScreen = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleGoogleLogin = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      console.log("🔐 Starting Google sign-in popup...")
      await signInWithPopup(auth, googleProvider)
      console.log("✅ Google sign-in SUCCESS!")
      
      // Do NOT navigate here - let App.jsx handle navigation after auth state updates
      // The auth state listener will trigger and navigate automatically
    } catch (err) {
      console.error("❌ Google sign-in error:", err)
      setIsLoading(false)
      
      let errorMsg = "Failed to sign in with Google"
      if (err.code === 'auth/popup-closed-by-user') {
        errorMsg = "Sign-in popup was closed. Please try again."
      } else if (err.code === 'auth/network-request-failed') {
        errorMsg = "Network error. Please check your internet connection."
      } else if (err.code === 'auth/cancelled-popup-request') {
        errorMsg = "Sign-in cancelled. Please try again."
      } else if (err.code === 'auth/popup-blocked') {
        errorMsg = "Popup blocked! Please allow popups for this site."
      }
      
      setError(errorMsg)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-madridDark to-madridBlack flex items-center justify-center p-4">
      <div className="bg-madridBlack border-2 border-madridGold rounded-2xl shadow-2xl w-full max-w-md p-8 text-center relative overflow-hidden">
        {/* Stadium lights */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-madridDark to-transparent">
          <div className="flex justify-center space-x-3 h-full">
            {[...Array(4)].map((_, i) => (
              <div 
                key={i}
                className="w-1.5 h-full bg-madridGold rounded-t animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
              ></div>
            ))}
          </div>
        </div>
        
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="bg-madridGold text-madridBlack w-20 h-20 rounded-full flex items-center justify-center font-bold text-4xl border-4 border-madridBlack">
              RM
            </div>
          </div>
          
          <h1 className="text-3xl font-bold font-display text-madridGold mb-2">Welcome to Madridistas</h1>
          <p className="text-gray-300 mb-8">Sign in with Google to access exclusive fan content</p>
          
          {error && (
            <div className="mb-6 p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-300 text-sm">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              {error}
            </div>
          )}
          
          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg font-medium flex items-center justify-center mb-6 transition-all ${
              isLoading 
                ? 'bg-gray-500 cursor-not-allowed' 
                : 'bg-white text-gray-800 hover:bg-gray-100 border border-gray-300 shadow-md hover:shadow-lg'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </span>
            ) : (
              <>
                <img 
                  src="https://yt3.googleusercontent.com/wjb1KjcaSgzXnqLUMTafDqgppr_LS7-A8sGf9DP1JJThg_Npp4EsiByYk9IPCkofvvD_3hy6dg=s900-c-k-c0x00ffffff-no-rj" 
                  alt="Google logo" 
                  className="w-5 h-5 mr-3"
                />
                Sign in with Google
              </>
            )}
          </button>
          
          <div className="text-xs text-gray-500 mb-6">
            By signing in, you agree to our <a href="#" className="text-madridGold hover:underline">Terms of Service</a> and <a href="#" className="text-madridGold hover:underline">Privacy Policy</a>
          </div>
          
          <div className="border-t border-madridGold/30 pt-6">
            <p className="text-xs text-gray-400">
              <i className="fas fa-lock mr-1"></i> Secure authentication powered by Firebase
            </p>
            <p className="text-xs text-gray-500 mt-1">
              This site is not affiliated with Real Madrid CF.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginScreen