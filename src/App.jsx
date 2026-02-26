import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import ScrollToTop from './components/ScrollToTop';
import Dashboard from './pages/Dashboard';
import ChecklistForm from './pages/ChecklistForm';
import ChecklistHistory from './pages/ChecklistHistory';
import ChecklistDetail from './pages/ChecklistDetail';
import ChecklistEdit from './pages/ChecklistEdit';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserProfile from './pages/UserProfile';
import UnauthorizedPage from './pages/UnauthorizedPage';
import SectorList from './pages/SectorList';
import MachineList from './pages/MachineList';
import PendingValidations from './pages/PendingValidations';
import { Toaster } from './components/ui/toaster';
import AppLayout from './components/AppLayout';

// Wrapped wrapper for detail pages that aren't specifically requested to be updated yet,
// but should ideally be in layout. 
// For now, I'll update the ones requested explicitly in the prompt to use AppLayout directly in the page component.
// Pages like ChecklistDetail might need manual wrapping if they weren't in the update list, 
// but to be safe and consistent, I'll wrap them here if they don't have it, or let them be if they do.
// Based on instructions, I updated specific pages. Let's see.
// ChecklistDetail was NOT in the specific "Update Task" list to wrap with AppLayout, 
// but it is a protected route. It currently has a Navbar in it? 
// No, the previous `App.jsx` had global Header. Now global Header is gone.
// So ALL protected pages need `AppLayout`.
// I will wrap the Route element in AppLayout if the page component itself doesn't include it.
// However, standard practice is either Layout Component wrapping Routes, or Pages using Layout.
// The prompt asked to "Update Dashboard to use AppLayout", "Update ChecklistForm...", etc.
// implying the Page Component itself handles the layout wrapping.
// For pages I didn't update (like ChecklistDetail, UserProfile, SectorList, etc.), they will break without a layout.
// I should wrap them here in App.jsx or create a Layout Route.
// I will use a Layout Route pattern for the general protected routes.

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Routes - Pages handle AuthLayout internally */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            {/* Pages that have AppLayout integrated internally */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/history" element={<ChecklistHistory />} />
            <Route path="/new" element={<ChecklistForm />} />
            <Route path="/checklist/:id/edit" element={<ChecklistEdit />} />

            {/* Pages that need Layout wrapping because they weren't updated in this turn */}
            <Route path="/checklist/:id" element={<AppLayout><ChecklistDetail /></AppLayout>} />
            <Route path="/profile" element={<AppLayout><UserProfile /></AppLayout>} />
            
            {/* Supervisor & Admin Routes */}
            <Route element={<RoleBasedRoute allowedRoles={['Supervisor', 'Admin']} />}>
              <Route path="/validations" element={<AppLayout><PendingValidations /></AppLayout>} />
            </Route>

            {/* Admin Only Routes */}
            <Route element={<RoleBasedRoute allowedRoles={['Admin']} />}>
              <Route path="/sectors" element={<AppLayout><SectorList /></AppLayout>} />
              <Route path="/machines" element={<AppLayout><MachineList /></AppLayout>} />
            </Route>
          </Route>
        </Routes>
        <Toaster />
      </Router>
    </AuthProvider>
  );
}

export default App;