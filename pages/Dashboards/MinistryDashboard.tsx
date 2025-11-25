import React from 'react';
import { MOCK_SCHOOLS } from '../../services/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Jan', attendance: 40 },
  { name: 'Feb', attendance: 60 },
  { name: 'Mar', attendance: 75 },
  { name: 'Apr', attendance: 62 },
  { name: 'May', attendance: 80 },
  { name: 'Jun', attendance: 70 },
  { name: 'Jul', attendance: 90 },
];

const regionData = [
  { name: 'Greater Accra', value: 85 },
  { name: 'Ashanti', value: 80 },
  { name: 'Central', value: 75 },
  { name: 'Northern', value: 60 },
  { name: 'Volta', value: 65 },
];

const MinistryDashboard: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Ministry Dashboard</h1>
          <p className="text-slate-500">National Overview • Term 2, 2025</p>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
          Emergency Broadcast
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Total Schools</p>
          <p className="text-2xl font-bold text-slate-900">{MOCK_SCHOOLS.length + 495}</p>
          <span className="text-xs text-green-600 font-medium">+12 this month</span>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Active Students</p>
          <p className="text-2xl font-bold text-slate-900">512,040</p>
          <span className="text-xs text-green-600 font-medium">98% Enrollment</span>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Avg. Attendance</p>
          <p className="text-2xl font-bold text-slate-900">84.5%</p>
          <span className="text-xs text-red-600 font-medium">-1.2% from last week</span>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Fee Collection</p>
          <p className="text-2xl font-bold text-slate-900">72%</p>
          <span className="text-xs text-slate-500 font-medium">National Average</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm lg:col-span-1">
          <h3 className="font-semibold text-slate-900 mb-4">School Distribution</h3>
          <div className="aspect-square bg-slate-100 rounded-md flex items-center justify-center relative overflow-hidden">
             {/* Abstract Map Graphic */}
             <svg viewBox="0 0 200 200" className="w-full h-full opacity-50">
                <path d="M40,160 Q80,120 120,160 T180,140" fill="none" stroke="#cbd5e1" strokeWidth="2" />
                <path d="M30,80 Q90,50 140,90 T190,60" fill="none" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="60" cy="140" r="4" fill="#16a34a" /> {/* Accra */}
                <circle cx="90" cy="90" r="4" fill="#16a34a" /> {/* Kumasi */}
                <circle cx="150" cy="50" r="4" fill="#dc2626" /> {/* Tamale (Red for attention) */}
                <circle cx="80" cy="110" r="4" fill="#16a34a" />
             </svg>
             <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur p-2 rounded text-xs border border-slate-200">
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-600"></div> Active</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-600"></div> Flagged</div>
             </div>
          </div>
        </div>

        {/* Attendance Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm lg:col-span-2">
           <h3 className="font-semibold text-slate-900 mb-4">National Attendance Trend</h3>
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={data}>
                 <defs>
                   <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#006B3F" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#006B3F" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                 <Tooltip />
                 <Area type="monotone" dataKey="attendance" stroke="#006B3F" strokeWidth={2} fillOpacity={1} fill="url(#colorAtt)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
               <h3 className="font-semibold text-slate-900 mb-4">Regional Performance (Avg Grade)</h3>
                <div className="h-64 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart layout="vertical" data={regionData}>
                     <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                     <XAxis type="number" hide />
                     <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                     <Tooltip cursor={{fill: 'transparent'}} />
                     <Bar dataKey="value" fill="#FCD116" radius={[0, 4, 4, 0]} barSize={20} />
                   </BarChart>
                 </ResponsiveContainer>
               </div>
           </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
               <h3 className="font-semibold text-slate-900 mb-4">Recent School Activations</h3>
               <ul className="divide-y divide-slate-100">
                 {MOCK_SCHOOLS.slice(0, 3).map(school => (
                   <li key={school.id} className="py-3 flex items-center justify-between">
                     <div className="flex items-center gap-3">
                       <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                          {school.name.substring(0, 2)}
                       </div>
                       <div>
                         <p className="text-sm font-medium text-slate-900">{school.name}</p>
                         <p className="text-xs text-slate-500">{school.district}</p>
                       </div>
                     </div>
                     <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">Just now</span>
                   </li>
                 ))}
               </ul>
           </div>
       </div>
    </div>
  );
};

export default MinistryDashboard;
