// src/App.jsx
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Auth Components
import { AuthProvider } from './web/context/AuthContext'; // The context for managing auth state
import ProtectedRoute from './web/context/ProtectedRoute'; // The component to protect routes
import UnauthorizedPage from './web/auth/UnauthorizedPage'; // The page for unauthorized access

// Import Public Pages
import HomePage from './web/user/HomePage';
import StorePage from './web/user/StorePage';
import SigninPage from './web/auth/SigninPage';
import SignupPage from './web/auth/SignupPage';

// Import Admin Dashboard Pages
import DashboardLayout from './web/admin/layouts/DashboardLayout';
import DashboardHome from './web/admin/pages/DashboardHome';
import ProductPage from './web/admin/pages/ProductPage/ProductPage';
import CategoryPage from './web/admin/pages/CategoryPage/CategoryPage';
import SubCategoryPage from './web/admin/pages/SubCategoryPage/SubCategoryPage';
import VendorPage from './web/admin/pages/Vendor/VendorPage';
import RiderListPage from './web/admin/pages/RiderListPage/RiderListPage';
import AgentPage from './web/admin/pages/Agent/AgentPage';
import DistrictPanchayathPage from './web/admin/pages/DistrictPanchayath/DistrictPanchayathPage';
import BrandsPage from './web/admin/pages/BrandsPage/BrandsPage';
import SuperAgentPage from './web/admin/pages/SuperAgent/SuperAgentPage';

// Import SuperAgent Dashboard Pages
import SuperAgentDashboardLayout from './web/superAgent/layouts/DashboardLayout';
import SuperAgentDashboardHome from './web/superAgent/pages/DashboardHome';
import ProductListingPage from './web/user/ProductListingPage';

function App() {
  return (
    // The BrowserRouter provides routing context to the entire app
    <BrowserRouter>
      {/* 
        The AuthProvider provides authentication state (user, login, logout) 
        to all child components. It must be inside the BrowserRouter.
      */}
      <AuthProvider>
        <Routes>
          {/* ===== PUBLIC ROUTES ===== */}
          {/* These routes are accessible to anyone, whether logged in or not. */}
          <Route path="/" element={<HomePage />} />
          <Route path="/stores" element={<StorePage/>} /> 
          <Route path="/product-list" element={<ProductListingPage/>} />
          <Route path="/signin" element={<SigninPage/>} /> 
          <Route path="/signup" element={<SignupPage/>} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* ===== ADMIN ROUTES ===== */}
          {/* 
            This entire route group is protected. 
            The user MUST be logged in AND have the category 'Admin' to access any of these routes.
          */}
          <Route path="/admin" element={
            <ProtectedRoute requiredRole="Admin">
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardHome />} />
            <Route path="product" element={<ProductPage />} />
            <Route path="brands" element={<BrandsPage/>} />
            <Route path="category" element={<CategoryPage />} />
            <Route path="subcategory" element={<SubCategoryPage />} />
            <Route path="vendor" element={<VendorPage/>} />
            <Route path="agent" element={<AgentPage/>}/>
            <Route path="super-agent" element={<SuperAgentPage/>}/>
            <Route path="master/district-panjayath" element={<DistrictPanchayathPage/>}/>
            <Route path="rider-list" element={<RiderListPage/>}/>
          </Route>

          {/* ===== SUPER-AGENT ROUTES ===== */}
        
          <Route path="/super-agent" element={
            <ProtectedRoute requiredRole="SuperAgent">
              <SuperAgentDashboardLayout/>
            </ProtectedRoute>
          }>
            <Route index element={<SuperAgentDashboardHome />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;