import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import { School } from '../../types';

const SchoolAdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchoolData = async () => {
      if (user?.schoolId) {
        try {
          const data = await api.getSchoolById(user.schoolId);
          setSchool(data || null);
        } catch (e) {
          console.error("Failed to fetch school", e);
        }
      }
      setLoading(false);
    };
    fetchSchoolData();
  }, [user]);

  if (loading) return <div className="p-10 text-center">Loading School Portal...</div>;
  if (!school) return <div className="p-10 text-center text-red-600">Access Denied: No school linked to your account.</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header with School Branding */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src={school.logoUrl} alt="Logo" className="w-16 h-16 rounded-full border-2 border-slate-100 object-cover" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{school.name}</h1>
            <p className="text-slate-500">Administrator Portal • {school.region}</p>
          </div>
        </div>
        <div className="text-center md:text-right">
             <span className="block text-sm text-slate-500">Contact Email</span>
             <span className="block text-sm font-medium text-slate-900">{school.contactEmail || 'N/A'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">Enrollment</h3>
            <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">Active</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{school.studentCount.toLocaleString()}</p>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }}></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
           <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">SMS Balance</h3>
             <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">Credits</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{school.smsCreditsBalance}</p>
           <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm border-l-4 border-l-red-500">
           <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">System Status</h3>
             <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">Online</span>
          </div>
          <p className="text-xl font-bold text-slate-900">{school.status}</p>
          <p className="text-xs text-slate-500 mt-2">RLS Security Active.</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
        <h3 className="font-bold text-lg text-slate-900 mb-6">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition text-center">
                <span className="block font-medium">Manage Staff</span>
            </button>
            <button className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition text-center">
                <span className="block font-medium">Timetable</span>
            </button>
             <button className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition text-center">
                <span className="block font-medium">Gradebooks</span>
            </button>
             <button className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition text-center">
                <span className="block font-medium">Settings</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default SchoolAdminDashboard;