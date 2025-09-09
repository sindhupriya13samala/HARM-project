import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/shared/Layout';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';

// Patient Pages
import { PatientDashboard } from './pages/patient/Dashboard';
import { PatientAppointments } from './pages/patient/Appointments';
import { BookAppointment } from './pages/patient/BookAppointment';

// Doctor Pages
import { DoctorDashboard } from './pages/doctor/Dashboard';

// Admin Pages
import { AdminDashboard } from './pages/admin/Dashboard';

// Shared Pages
import { Profile } from './pages/shared/Profile';

function AppRoutes() {
  const { user } = useAuth();

  const getDashboardRoute = () => {
    switch (user?.role) {
      case 'patient': return <PatientDashboard />;
      case 'doctor': return <DoctorDashboard />;
      case 'admin': return <AdminDashboard />;
      default: return <PatientDashboard />;
    }
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Layout>
            {getDashboardRoute()}
          </Layout>
        </ProtectedRoute>
      } />

      {/* Patient Routes */}
      <Route path="/appointments" element={
        <ProtectedRoute>
          <Layout>
            <PatientAppointments />
          </Layout>
        </ProtectedRoute>
      } />

      <Route path="/book-appointment" element={
        <ProtectedRoute>
          <Layout>
            <BookAppointment />
          </Layout>
        </ProtectedRoute>
      } />

      {/* Shared Routes */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <Layout>
            <Profile />
          </Layout>
        </ProtectedRoute>
      } />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;