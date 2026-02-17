import { useState } from 'react';
import { FaBars, FaHome, FaFutbol, FaHistory } from 'react-icons/fa';

const Navigation = ({ isMobileMenuOpen, toggleMobileMenu }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const NavItem = ({ page, icon: Icon, children }) => {
    const isActive = currentPage === page;
    const baseClasses = "flex items-center space-x-2 font-medium text-lg";
    const activeClasses = isActive 
      ? "text-madridGold border-b-2 border-madridGold pb-1" 
      : "text-gray-300 hover:text-madridGold transition-colors";
    
    return (
      <li>
        <button
          onClick={() => {
            setCurrentPage(page);
            if (isMenuOpen) setIsMenuOpen(false);
            if (toggleMobileMenu) toggleMobileMenu();
          }}
          className={`${baseClasses} ${activeClasses}`}
        >
          <Icon className="text-xl" />
          <span>{children}</span>
        </button>
      </li>
    );
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex space-x-8">
          <NavItem page="home" icon={FaHome}>Home</NavItem>
          <NavItem page="players" icon={FaFutbol}>Players</NavItem>
          <NavItem page="history" icon={FaHistory}>History</NavItem>
        </ul>
      </nav>
      
      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-madridGold hover:text-white transition-colors"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <FaBars className="text-2xl" />
      </button>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-madridBlack border-t border-madridGold py-4 absolute top-full left-0 right-0 z-50">
          <ul className="flex flex-col items-center space-y-4">
            <NavItem page="home" icon={FaHome} isMobile={true}>Home</NavItem>
            <NavItem page="players" icon={FaFutbol} isMobile={true}>Players</NavItem>
            <NavItem page="history" icon={FaHistory} isMobile={true}>History</NavItem>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navigation;