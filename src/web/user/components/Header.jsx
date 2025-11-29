import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext"; // Import the useAuth hook
import logo from "../../../assets/img/logo/sara-new-logo.png";
import { FiMenu, FiX, FiUser, FiLogOut } from "react-icons/fi"; // Added icons

const Header = () => {
  // Get user and logout function from the AuthContext
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null); // Ref for click outside detection

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false); // Close the menu after logout
    setIsMobileMenuOpen(false); // Close mobile menu if open
  };

  // Effect to close the profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="w-full border-b border-gray-100 bg-white sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Sara Shopy Logo"
            className="h-12 sm:h-16 lg:h-20 transition-all duration-300"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-purple-600 transition-colors">
            Groceries
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            Offers
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            Rewards
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            About
          </a>

          {/* Conditional Rendering: Sign In or Profile Menu */}
          {user ? (
            // User is logged in - show profile menu
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors"
              >
                <span className="bg-purple-100 text-purple-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                  {user.username.charAt(0).toUpperCase()}
                </span>
                <span>{user.username}</span>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 border border-gray-100 py-2">
                  <a
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <FiUser size={16} />
                    <span>Profile</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <span>Orders</span>
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 text-left"
                  >
                    <FiLogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            // User is not logged in - show sign in button
            <a href="/signin">
              <button className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-5 py-2.5 rounded-full font-bold transition-all duration-300 transform hover:scale-105">
                Sign in
              </button>
            </a>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-gray-100 transition-colors"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 py-4 flex flex-col gap-4 text-gray-700 font-medium">
          <a
            href="#"
            className="hover:text-purple-600 transition-colors py-2 border-b border-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Groceries
          </a>
          <a
            href="#"
            className="hover:text-purple-600 transition-colors py-2 border-b border-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Offers
          </a>
          <a
            href="#"
            className="hover:text-purple-600 transition-colors py-2 border-b border-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Rewards
          </a>
          <a
            href="#"
            className="hover:text-purple-600 transition-colors py-2 border-b border-gray-100"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </a>

          {/* Conditional Rendering for Mobile Menu */}
          {user ? (
            <>
              <div className="py-2 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                  <span>{user.username}</span>
                </div>
              </div>
              <a
                href="#"
                className="hover:text-purple-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Profile
              </a>
              <a
                href="#"
                className="hover:text-purple-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Orders
              </a>
              <button
                onClick={handleLogout}
                className="w-full text-left hover:text-purple-600 transition-colors py-2"
              >
                Logout
              </button>
            </>
          ) : (
            <a href="/signin" className="mt-2">
              <button
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-6 py-3 rounded-full font-bold transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign in
              </button>
            </a>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;