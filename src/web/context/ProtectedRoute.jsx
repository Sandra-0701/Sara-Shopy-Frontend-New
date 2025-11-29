// src/web/context/ProtectedRoute.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ children, requiredRole, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  // 1. Show a loading indicator while authentication status is being checked
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#fffdf8]">
        <div className="text-xl font-semibold text-gray-600">Checking authentication...</div>
      </div>
    );
  }

  // 2. If not authenticated, redirect to the login page
  if (!isAuthenticated) {
    // Pass the intended location so we can redirect them back after login
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // --- BUG FIXES START HERE ---

  // 3. Check if a user object exists. If not, we can't verify roles.
  // This prevents the app from crashing if `user` is null.
  if (!user) {
    console.error("ProtectedRoute: User is authenticated but the user object is missing.");
    return <Navigate to="/unauthorized" replace />;
  }

  // 4. If a specific role is required, check for it (case-insensitively)
  if (requiredRole) {
    // We use toLowerCase() to make the comparison robust against casing issues
    if (user.category.toLowerCase() !== requiredRole.toLowerCase()) {
      console.log(`Access denied. Required role: ${requiredRole}, User role: ${user.category}`);
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // 5. If a list of allowed roles is provided, check if the user's role is in that list (case-insensitively)
  if (allowedRoles) {
    const userRole = user.category.toLowerCase();
    const normalizedAllowedRoles = allowedRoles.map(role => role.toLowerCase());
    
    if (!normalizedAllowedRoles.includes(userRole)) {
      console.log(`Access denied. Allowed roles: ${allowedRoles.join(', ')}, User role: ${user.category}`);
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // --- BUG FIXES END HERE ---

  // 6. If all checks pass, render the protected component
  return children;
};

export default ProtectedRoute;