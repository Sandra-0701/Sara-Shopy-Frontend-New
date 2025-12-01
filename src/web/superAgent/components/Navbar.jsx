import React, { useState } from "react";
import { FiSearch, FiBell, FiSettings, FiLogOut, FiUser, FiMenu, FiX } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext"; // Import useAuth hook

export default function Navbar() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { user, logout } = useAuth(); // Get user data and logout function from AuthContext
  
  const handleLogout = () => {
    logout(); // Call logout function from AuthContext
    setShowProfileMenu(false); // Close menu after logout
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };
  
  return (
    <div className="w-full bg-black shadow-lg p-3 sm:p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-lg sm:text-xl font-semibold text-white">Super Agent Dashboard</h1>
        
        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="bg-gray-900 text-white border border-gray-800 rounded-lg px-4 py-2 pl-10 focus:outline-none focus:border-yellow-500 transition-colors w-48 sm:w-64"
            />
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
          </div>
          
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
                  <p className="text-gray-400 text-sm">{user?.category || 'Role'}</p>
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

        {/* Mobile Menu Button */}
        <button 
          className="sm:hidden text-gray-400 hover:text-white transition-colors p-2"
          onClick={toggleMobileMenu}
        >
          {showMobileMenu ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="sm:hidden mt-4 bg-gray-900 rounded-lg p-4 border border-gray-800">         
          {/* Mobile Navigation Items */}
          <div className="space-y-3">
            {/* Notifications */}
            <button className="flex items-center justify-between w-full text-gray-300 hover:bg-gray-800 hover:text-white rounded transition-colors p-3">
              <span>Notifications</span>
              <div className="relative">
                <FiBell size={20} />
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
              </div>
            </button>
            
            {/* Profile */}
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="bg-yellow-500 w-8 h-8 rounded-full flex items-center justify-center">
                    <FiUser className="text-black" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{user?.username || 'User'}</p>
                    <p className="text-gray-400 text-sm">{user?.category || 'Role'}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded transition-colors p-2">
                  <FiSettings size={16} />
                  <span>Settings</span>
                </a>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded transition-colors p-2 w-full text-left"
                >
                  <FiLogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}