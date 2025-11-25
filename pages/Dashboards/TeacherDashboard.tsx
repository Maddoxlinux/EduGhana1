import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import { Grade } from '../../types';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);

  // In a real app, we would select Class/Subject from a dropdown first.
  // For this demo, we auto-load the first available data.
  useEffect(() => {
    const init = async () => {
      if (user?.id) {
        try {
           // Hardcoded subject ID for demo purposes (Core Math from Schema)
           const demoSubjectId = 's0000000-0000-0000-0000-000000000001';
           const data = await api.getGradebook('demo-class', demoSubjectId);
           setGrades(data);
        } catch (e) {
           console.error(e);
        }
      }
      setLoading(false);
    }
    init();
  }, [user]);

  if (loading) return <div className="p-10">Loading Gradebook...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Gradebook</h1>
          <p className="text-slate-500">Core Mathematics • SHS 2 Science A</p>
        </div>
        <div className="flex gap-2">
             <button className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800">
                Message Parents
            </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">CA (30%)</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">Exam (70%)</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {grades.length === 0 ? (
                <tr><td colSpan={5} className="p-4 text-center text-gray-500">No students enrolled yet.</td></tr>
            ) : (
                grades.map((grade) => (
                <tr key={grade.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grade.studentName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <input type="number" className="w-16 text-sm border-gray-300 rounded p-1" defaultValue={grade.caScore} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <input type="number" className="w-16 text-sm border-gray-300 rounded p-1" defaultValue={grade.examScore} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{grade.totalScore}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 cursor-pointer hover:underline">Edit</td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherDashboard;