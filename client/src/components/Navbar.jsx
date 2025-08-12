import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { assets, menuLinks } from '../assets/assets';
import { useAuth } from '../context/AuthContext'; // Import useAuth hook

const Navbar = ({ setShowLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { isAuthenticated, logoutUser, currentUser } = useAuth(); // Use auth context

  const isHome = location.pathname === '/';

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/cars?search=${searchTerm}`);
      setSearchTerm('');
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-gray-300 relative transition-all ${
        isHome ? 'bg-light' : 'bg-white'
      }`}
      role="navigation"
    >
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="h-8" />
      </Link>

      {/* Navigation Links */}
      <div
        className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-gray-300 right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${
          isHome ? 'bg-light' : 'bg-white'
        } ${open ? 'max-sm:translate-x-0' : 'max-sm:translate-x-full'}`}
      >
        {menuLinks.map((menuLink, index) => (
          <Link key={index} to={menuLink.path} onClick={() => setOpen(false)}>
            {menuLink.name}
          </Link>
        ))}

        {/* Auth Buttons and Role Toggle */}
        <div className="flex max-sm:flex-col items-start sm:items-center gap-6">
          
          {/* --- This is the change --- */}
          {/* Only show Dashboard button if user is authenticated AND is an owner */}
          {isAuthenticated && currentUser?.is_owner && (
            <button onClick={() => navigate('/owner')} className="cursor-pointer">
              Dashboard
            </button>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span>Hi, {currentUser.username}</span>
              <button
                onClick={handleLogout}
                className="cursor-pointer px-8 py-2 bg-red-500 hover:bg-red-600 transition-all text-white rounded-lg"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="cursor-pointer px-8 py-2 bg-blue-500 hover:bg-blue-600 transition-all text-white rounded-lg"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button
        className="sm:hidden cursor-pointer"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="Menu" />
      </button>
    </nav>
  );
};

export default Navbar;
