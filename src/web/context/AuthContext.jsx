// src/web/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../utils/api'; // Using our centralized API helper

// Create the authentication context
const AuthContext = createContext();

// Custom hook to easily access the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider component that wraps the app and makes auth state available
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // On initial load, check if user is logged in (persist login)
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('userData');

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error("Failed to parse user data from localStorage", e);
        // Clear any corrupted data
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
      }
    }
    setLoading(false);
  }, []); 

  // Login function
  
const login = async (username, password) => {
  try {
    const response = await apiRequest('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });

    // Check if the response is ok
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Login failed');
    }

    // Parse the JSON response
    const data = await response.json();

    // Store token and user data in localStorage for persistence
    localStorage.setItem('token', data.token);
    const userData = {
      id: data._id,
      username: data.username,
      category: data.category
    };
    localStorage.setItem('userData', JSON.stringify(userData));
    
    // Update state
    setUser(userData);
    
    // Return success status and user data
    return { success: true, user: userData };
  } catch (error) {
    console.error('Login error:', error);
    // Return the error message
    return { success: false, message: error.message || 'Network error. Please check your connection.' };
  }
};

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    setUser(null);
    navigate('/signin'); // Redirect to login page after logout
  };

  // Value object provided to the rest of the app
  const value = {
    user,
    login,
    logout,
    loading, // Expose loading state
    isAuthenticated: !!user,
    isAdmin: user?.category === 'Admin',
    isSuperAgent: user?.category === 'SuperAgent',
    isAgent: user?.category === 'Agent',
    isVendor: user?.category === 'Vendor',
    isRider: user?.category === 'Rider',
    isUser: user?.category === 'User'
  };

  // Show a loading indicator while auth state is being determined
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#fffdf8]">
        <div className="text-xl font-semibold text-gray-600">Loading...</div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;