// src/web/auth/UnauthorizedPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../user/components/Header'; // Adjust path if needed
import Footer from '../user/components/Footer'; // Adjust path if needed

const UnauthorizedPage = () => {
  return (
    <div className="font-sans bg-[#fffdf8] text-gray-800 min-h-screen flex flex-col">
      {/* ===== NAVBAR ===== */}
      <Header />
      
      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-grow flex items-center justify-center py-16">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-lg mx-auto">
          {/* 403 Error Code */}
          <h1 className="text-8xl font-bold text-red-500 mb-4">403</h1>
          
          {/* Access Denied Message */}
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Access Denied
          </h2>
          
          <p className="text-lg text-gray-600 mb-8">
            You don't have permission to access this page.
            <br />
            Please contact your administrator if you think this is a mistake.
          </p>
          
          {/* Back to Home Button */}
          <Link 
            to="/" 
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-block shadow-md hover:shadow-lg"
          >
            Go to Home
          </Link>
        </div>
      </main>
      
      {/* ===== FOOTER ===== */}
      <Footer />
    </div>
  );
};

export default UnauthorizedPage;