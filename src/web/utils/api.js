// src/utils/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * A wrapper around the native fetch API to handle common tasks.
 * - Automatically adds the Authorization header if a token exists.
 * - Handles 401 Unauthorized errors by clearing storage and redirecting.
 * - Sets default headers for JSON content.
 *
 * @param {string} endpoint - The API endpoint (e.g., '/api/auth/login').
 * @param {object} options - The options object for fetch (e.g., { method: 'POST', body: {...} }).
 * @returns {Promise<Response>} - The fetch response object.
 */
export const apiRequest = async (endpoint, options = {}) => {
  // Get the token from localStorage
  const token = localStorage.getItem('token');
  
  // Set up default headers
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      // Add Authorization header if token exists
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };

  // Merge default options with any options passed to the function
  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers, // Allow overriding of default headers
    },
  };

  try {
    // Ensure API_BASE_URL is defined
    if (!API_BASE_URL) {
      throw new Error('API_BASE_URL is not defined. Please check your environment variables.');
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    // Handle unauthorized responses (e.g., expired token, invalid token)
    if (response.status === 401) {
      console.error('Unauthorized! Logging out and redirecting.');
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
      // Force a full page redirect to the login page
      window.location.href = '/signin';
      return; // Prevent further execution
    }

    // Return the response for the calling function to handle (e.g., .json())
    return response;
  } catch (error) {
    console.error('API Request failed:', error);
    // You could implement more sophisticated error handling here (e.g., toast notifications)
    throw error; // Re-throw the error to be caught by the caller
  }
};