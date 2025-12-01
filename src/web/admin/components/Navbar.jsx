import React, { useState } from "react";
import { FiSearch, FiBell, FiSettings, FiLogOut, FiUser, FiMenu } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext"; // Import the useAuth hook

export default function Navbar({ toggleMobileMenu, isMobileMenuOpen }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const { logout, user } = useAuth(); // Get logout function and user data from AuthContext
  
  const handleLogout = () => {
    logout();
    setShowProfileMenu(false); // Close the menu after logout
  };
  
  return (
    <div className="w-full bg-black shadow-lg p-2 sm:p-4 flex justify-between items-center">
      <div className="flex items-center">
        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white mr-3"
          onClick={toggleMobileMenu}
        >
          <FiMenu size={24} />
        </button>
        
        <h1 className="text-lg sm:text-xl font-semibold text-white">Dashboard</h1>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search Bar - Hidden on small screens, shown when toggled */}
        <div className={`${showMobileSearch ? 'flex' : 'hidden'} sm:flex absolute top-14 left-0 right-0 p-4 bg-black sm:relative sm:top-0 sm:p-0 z-20`}>
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search..."
              className="bg-gray-900 text-white border border-gray-800 rounded-lg px-4 py-2 pl-10 focus:outline-none focus:border-yellow-500 transition-colors w-full sm:w-64"
            />
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
          </div>
        </div>
        
        {/* Mobile Search Toggle Button */}
        <button 
          className="sm:hidden text-gray-400 hover:text-white transition-colors"
          onClick={() => setShowMobileSearch(!showMobileSearch)}
        >
          <FiSearch size={20} />
        </button>
        
        {/* Notification Icon */}
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <FiBell size={20} />
          <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
        </button>
        
        {/* Profile Section */}
        <div className="relative">
          <button 
            className="flex items-center gap-2"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="bg-yellow-500 w-8 h-8 rounded-full flex items-center justify-center">
              <FiUser className="text-black" />
            </div>
          </button>
          
          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-xl z-10 border border-gray-800">
              <div className="p-3 border-b border-gray-800">
                <p className="text-white font-medium">{user?.username || 'User'}</p>
                <p className="text-gray-400 text-sm truncate">{user?.email || 'user@example.com'}</p>
              </div>
              <div className="p-1">
                <a href="#" className="flex items-center gap-3 p-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded transition-colors">
                  <FiSettings size={16} />
                  <span>Settings</span>
                </a>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 p-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded transition-colors w-full text-left"
                >
                  <FiLogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}