const LoadingScreen = ({ theme = 'dark' }) => {
  // Theme-aware colors
  const bgColor = theme === 'dark' ? 'bg-madridBlack' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-madridGold' : 'text-madridDark'
  const secondaryColor = theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
  const progressBarBg = theme === 'dark' ? 'bg-madridDark' : 'bg-gray-200'
  const progressBarFill = theme === 'dark' ? 'bg-madridGold' : 'bg-madridBlue'

  return (
    <div className={`min-h-screen ${bgColor} flex flex-col items-center justify-center p-4 transition-colors duration-300`}>
      <div className="text-center">
        {/* Animated Crest */}
        <div className="relative mb-8">
          <div className={`bg-madridGold ${theme === 'dark' ? 'text-madridBlack' : 'text-white'} w-32 h-32 rounded-full flex items-center justify-center font-bold text-6xl border-4 ${theme === 'dark' ? 'border-madridBlack' : 'border-white'} mx-auto relative overflow-hidden shadow-2xl`}>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 opacity-30 animate-pulse"></div>
            RM
          </div>
          <div className={`absolute inset-0 border-4 ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'} rounded-full animate-spin opacity-30 mt-1 ml-1`}></div>
          <div className={`absolute inset-0 border-8 ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'} rounded-full animate-spin opacity-20 mt-1 ml-1`} style={{animationDirection: 'reverse'}}></div>
        </div>
        
        {/* Loading Text */}
        <h1 className={`text-5xl font-bold font-display ${textColor} mb-4 animate-fade-in`}>
          Hala Madrid!
        </h1>
        <p className={`text-2xl ${secondaryColor} mb-10 animate-fade-in animation-delay-200`}>
          Loading your exclusive fan experience...
        </p>
        
        {/* Progress Bar */}
        <div className={`w-96 ${progressBarBg} rounded-full h-5 overflow-hidden mx-auto mb-8 border ${theme === 'dark' ? 'border-madridGold/30' : 'border-gray-300'}`}>
          <div 
            className={`${progressBarFill} h-full rounded-full animate-pulse`}
            style={{width: '85%'}}
          ></div>
        </div>
        
        {/* Loading Dots */}
        <div className="flex justify-center space-x-4">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i}
              className={`w-5 h-5 ${theme === 'dark' ? 'bg-madridGold' : 'bg-madridBlue'} rounded-full animate-bounce`}
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
      
      {/* Stadium Silhouette - Only show in dark mode */}
      {theme === 'dark' && (
        <div className="mt-16 w-full max-w-4xl relative">
          <div className="h-32 bg-gradient-to-t from-madridDark to-transparent rounded-t-3xl border-x border-madridGold/30"></div>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-madridGold text-xl font-bold flex items-center">
            <i className="fas fa-crown mr-3 text-2xl"></i>
            Est. 1902
          </div>
        </div>
      )}
      
      {/* Light mode decorative element */}
      {theme === 'light' && (
        <div className="mt-12 text-center">
          <div className="w-48 h-1 bg-gradient-to-r from-madridGold to-madridBlue mx-auto rounded-full"></div>
          <p className="mt-4 text-madridDark font-medium">The most prestigious club in football history</p>
        </div>
      )}
    </div>
  )
}

export default LoadingScreen