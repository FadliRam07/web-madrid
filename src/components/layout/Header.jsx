import { useState, useEffect, useContext } from 'react'
import { FaBars, FaHome, FaFutbol, FaHistory, FaUser, FaSignOutAlt, FaMoon, FaSun } from 'react-icons/fa'
import { useTheme } from '../../App'

const Header = ({ user, onLogout, currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { theme, toggleTheme, themeValues } = useTheme()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu')) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showUserMenu])

  const handleNavClick = (page) => {
    onNavigate(page)
    setMobileMenuOpen(false)
    setShowUserMenu(false)
  }

  const NavItem = ({ page, icon: Icon, label }) => {
    const isActive = currentPage === page
    return (
      <li>
        <button
          onClick={() => handleNavClick(page)}
          className={`flex items-center space-x-2 font-medium py-2 px-1 rounded-lg transition-all ${
            isActive
              ? 'text-madridGold font-bold scale-105' 
              : `${themeValues.textSecondary} hover:bg-madridDark/30`
          }`}
          aria-current={isActive ? 'page' : undefined}
        >
          <Icon className={`text-lg ${isActive ? 'text-madridGold' : themeValues.textSecondary}`} />
          <span className="hidden md:inline">{label}</span>
        </button>
      </li>
    )
  }

  return (
    <header className={`${themeValues.headerBg} ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'} border-b-2 sticky top-0 z-50 backdrop-blur-sm shadow-md`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div 
            className={`bg-madridGold ${theme === 'dark' ? 'text-madridBlack' : 'text-white'} w-11 h-11 rounded-full flex items-center justify-center font-bold text-xl cursor-pointer shadow-lg transform hover:scale-110 transition-transform`}
            onClick={() => handleNavClick('home')}
            title="Home"
          >
            RM
          </div>
          <h1 
            className={`text-2xl font-bold font-display ${theme === 'dark' ? 'text-madridGold' : 'text-madridBlue'} hidden md:block cursor-pointer`}
            onClick={() => handleNavClick('home')}
          >
            MADRIDISTAS
          </h1>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <NavItem page="home" icon={FaHome} label="Home" />
          <NavItem page="players" icon={FaFutbol} label="Players" />
          <NavItem page="history" icon={FaHistory} label="History" />
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full ${theme === 'dark' ? 'hover:bg-madridDark' : 'hover:bg-gray-100'} transition-all`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <FaSun className="text-yellow-400 text-xl" />
            ) : (
              <FaMoon className="text-gray-800 text-xl" />
            )}
          </button>
          
          {/* User Menu */}
          <div className="relative user-menu ml-2">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 focus:outline-none"
              aria-expanded={showUserMenu}
            >
              <div className="w-10 h-10 rounded-full bg-madridGold border-2 border-white overflow-hidden shadow-md">
                <img 
                  src={user?.avatar} 
                  alt={user?.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=${theme === 'dark' ? '003e7e' : 'f9c941'}&color=${theme === 'dark' ? 'fff' : '003e7e'}`
                  }}
                />
              </div>
              <span className={`text-sm font-medium hidden sm:block ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
                {user?.name.split(' ')[0]}
              </span>
            </button>
            
            {showUserMenu && (
              <div className={`${themeValues.cardBg} border ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'} rounded-xl shadow-2xl py-2 z-50 overflow-hidden absolute right-0 mt-2 w-60`}>
                <div className={`px-4 py-3 border-b ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'}`}>
                  <div className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{user?.name}</div>
                  <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} truncate`}>{user?.email}</div>
                </div>
                <div className="px-3 py-2">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className={`font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Theme</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleTheme()
                      }}
                      className={`p-1.5 rounded-full ${theme === 'dark' ? 'hover:bg-madridDark' : 'hover:bg-gray-100'}`}
                    >
                      {theme === 'dark' ? (
                        <FaSun className="text-yellow-400" />
                      ) : (
                        <FaMoon className="text-gray-800" />
                      )}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setShowUserMenu(false)
                      onLogout()
                    }}
                    className={`w-full flex items-center justify-center space-x-2 py-2.5 mt-1 rounded-lg ${theme === 'dark' ? 'hover:bg-madridDark' : 'hover:bg-gray-100'} transition-colors`}
                  >
                    <FaSignOutAlt className={`text-lg ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`} />
                    <span className={`font-medium ${theme === 'dark' ? 'text-red-300' : 'text-red-700'}`}>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
        
        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-3 md:hidden">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full ${theme === 'dark' ? 'hover:bg-madridDark' : 'hover:bg-gray-100'}`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <FaSun className="text-yellow-400 text-xl" />
            ) : (
              <FaMoon className="text-gray-800 text-xl" />
            )}
          </button>
          <button 
            className={`text-madridGold hover:text-white transition-colors ${theme === 'light' && 'text-madridBlue hover:text-madridDark'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <FaBars className="text-2xl" />
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`${themeValues.bgSecondary} border-t ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'} py-4`}>
          <ul className="flex flex-col items-center space-y-4">
            <NavItem page="home" icon={FaHome} label="Home" />
            <NavItem page="players" icon={FaFutbol} label="Players" />
            <NavItem page="history" icon={FaHistory} label="History" />
            <li className={`border-t ${theme === 'dark' ? 'border-madridGold' : 'border-madridBlue'} pt-4 w-full px-6 mt-2`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-14 h-14 rounded-full bg-madridGold overflow-hidden mr-3 border-2 border-white">
                    <img 
                      src={user?.avatar} 
                      alt={user?.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=${theme === 'dark' ? '003e7e' : 'f9c941'}&color=${theme === 'dark' ? 'fff' : '003e7e'}`
                      }}
                    />
                  </div>
                  <div>
                    <div className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{user?.name}</div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} truncate w-36`}>{user?.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onLogout()
                  }}
                  className={`${themeValues.textSecondary} hover:text-red-500 p-2`}
                  title="Logout"
                  aria-label="Logout"
                >
                  <FaSignOutAlt className="text-2xl" />
                </button>
              </div>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Header