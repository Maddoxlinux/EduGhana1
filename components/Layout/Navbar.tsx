import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { user, login, logout, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // LOGIN HANDLER: Automates the login for Demo Accounts defined in schema.sql
  const handleDemoLogin = async (role: UserRole) => {
    let email = "";
    if (role === UserRole.SUPER_ADMIN) email = "admin@moe.gov.gh";
    else if (role === UserRole.SCHOOL_ADMIN) email = "headmaster@achimota.edu.gh";
    else if (role === UserRole.TEACHER) email = "teacher@achimota.edu.gh";
    
    // Pass the standard demo password defined in the SQL script
    await login(email, "password123");
    
    // Navigation is handled by AuthContext or useEffect in pages, 
    // but explicit navigation helps for better UX immediately after click
    if (role === UserRole.SUPER_ADMIN) navigate('/dashboard/ministry');
    else if (role === UserRole.SCHOOL_ADMIN) navigate('/dashboard/school');
    else if (role === UserRole.TEACHER) navigate('/dashboard/teacher');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <nav className={`w-full z-50 transition-colors duration-300 ${isDashboard ? 'bg-white shadow-sm border-b border-slate-200' : 'bg-transparent absolute top-0 left-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="black"/>
            </svg>
            <span className={`font-bold text-xl tracking-tight ${isDashboard ? 'text-slate-900' : 'text-white'}`}>
              EduGhana OS
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {!user ? (
              <div className="flex items-center space-x-2">
                 <span className={`text-sm ${isDashboard ? 'text-slate-600' : 'text-white/80'} mr-2`}>
                    {isLoading ? 'Loading...' : 'Demo Access:'}
                 </span>
                 <button onClick={() => handleDemoLogin(UserRole.SUPER_ADMIN)} disabled={isLoading} className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800 text-white hover:bg-slate-700 transition">Ministry</button>
                 <button onClick={() => handleDemoLogin(UserRole.SCHOOL_ADMIN)} disabled={isLoading} className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800 text-white hover:bg-slate-700 transition">Headmaster</button>
                 <button onClick={() => handleDemoLogin(UserRole.TEACHER)} disabled={isLoading} className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800 text-white hover:bg-slate-700 transition">Teacher</button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end">
                  <span className={`text-sm font-semibold ${isDashboard ? 'text-slate-900' : 'text-white'}`}>{user.fullName}</span>
                  <span className={`text-xs ${isDashboard ? 'text-slate-500' : 'text-white/80'}`}>{user.role.replace('_', ' ')}</span>
                </div>
                <img src={user.avatarUrl || `https://ui-avatars.com/api/?name=${user.fullName}`} alt="Avatar" className="h-8 w-8 rounded-full border border-slate-200" />
                <button 
                  onClick={handleLogout}
                  className={`ml-2 text-sm font-medium hover:underline ${isDashboard ? 'text-red-600' : 'text-white'}`}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;