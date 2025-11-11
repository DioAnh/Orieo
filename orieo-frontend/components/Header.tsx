import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../App';
import { OrieoLogo } from './OrieoLogo';
import { MenuIcon, CloseIcon } from './Icons';

const Header: React.FC = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close mobile menu on navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    auth?.logout();
    navigate('/login');
  };

  const menuItems = auth?.user ? (
    <>
      <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 font-semibold px-3 py-1 rounded-full order-first md:order-none my-4 md:my-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5 2a1 1 0 00-1 1v1.172l-1.707 1.707A1 1 0 003 7.586V10a1 1 0 001 1h12a1 1 0 001-1V7.586a1 1 0 00-.293-.707L15 4.172V3a1 1 0 00-1-1H6a1 1 0 00-1-1H5zM3 12v3a2 2 0 002 2h10a2 2 0 002-2v-3H3z" clipRule="evenodd" />
        </svg>
        <span>{auth.user.points} PTS</span>
      </div>
      <Link to="/profile" className="text-text-secondary hover:text-primary font-medium transition-colors text-lg md:text-base py-2 md:py-0">
        Hồ sơ
      </Link>
      <button
        onClick={handleLogout}
        className="bg-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary-focus transition-all duration-300 transform hover:scale-105 w-full md:w-auto text-center"
      >
        Đăng xuất
      </button>
    </>
  ) : (
    <>
      <Link to="/login" className="text-text-secondary hover:text-primary font-medium transition-colors text-lg md:text-base py-2 md:py-0">
        Đăng nhập
      </Link>
      <Link
        to="/register"
        className="bg-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary-focus transition-all duration-300 w-full md:w-auto text-center"
      >
        Đăng ký
      </Link>
    </>
  );

  return (
    <header className="bg-card-bg/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 z-[60]">
          <OrieoLogo className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-primary tracking-tight">Orieo</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {menuItems}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden z-[60]">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
             {isMenuOpen ? <CloseIcon className="h-7 w-7 text-text-primary"/> : <MenuIcon className="h-7 w-7 text-text-primary"/>}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        <div 
            className={`md:hidden fixed inset-0 bg-black/40 z-40 transition-opacity ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
        ></div>
        <div className={`md:hidden fixed top-0 right-0 h-full w-2/3 max-w-xs bg-card-bg shadow-2xl z-50 transform ${isMenuOpen ? 'animate-slideInRight' : 'animate-slideOutRight pointer-events-none'}`}>
          <nav className="flex flex-col items-center gap-6 p-8 pt-24">
            {menuItems}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;