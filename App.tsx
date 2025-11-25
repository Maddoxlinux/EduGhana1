import React from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import PublicGateway from './pages/PublicGateway';
import MinistryDashboard from './pages/Dashboards/MinistryDashboard';
import SchoolAdminDashboard from './pages/Dashboards/SchoolAdminDashboard';
import TeacherDashboard from './pages/Dashboards/TeacherDashboard';
import Navbar from './components/Layout/Navbar';
import { AuthProvider } from './contexts/AuthContext';

// Layout wrapper to include Navbar on all pages
const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<PublicGateway />} />
            
            {/* Dashboard Routes - In a real app these would be protected by auth middleware */}
            <Route path="/dashboard/ministry" element={<MinistryDashboard />} />
            <Route path="/dashboard/school" element={<SchoolAdminDashboard />} />
            <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          </Route>
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
