import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MINISTRY_ANNOUNCEMENTS } from '../services/mockData';
import { api } from '../services/api';
import { School } from '../types';

const PublicGateway: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<School[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.length > 1) {
        setIsSearching(true);
        try {
          // Use the unified API which handles Supabase or Mock fallback
          const results = await api.getSchools(searchQuery);
          setSearchResults(results);
        } catch (err) {
          console.error("Search failed", err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section with National Colors */}
      <div className="relative bg-white overflow-hidden">
        {/* Flag Gradient Background */}
        <div className="absolute inset-0 z-0 opacity-90" style={{
          background: `linear-gradient(180deg, #CE1126 0%, #CE1126 33%, #FCD116 33%, #FCD116 66%, #006B3F 66%, #006B3F 100%)`
        }}></div>
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 text-center">
          <div className="mb-6 flex justify-center">
             <div className="bg-white p-3 rounded-full shadow-lg">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="black"/>
                </svg>
             </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4 drop-shadow-md">
            Welcome to EduGhana OS
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-3xl mx-auto drop-shadow-sm">
            The National Education Portal connecting over 500 schools, 20,000 teachers, and 500,000 students.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative flex items-center">
              <input
                type="text"
                className="block w-full rounded-full border-0 py-4 pl-6 pr-14 text-gray-900 shadow-xl ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-yellow-400 sm:text-lg sm:leading-6"
                placeholder="Find Your School (e.g., Achimota, Kumasi Senior High)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 flex py-1.5 pr-1.5">
                <button className="inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Search Results Dropdown */}
            {(searchQuery.length > 1) && (
              <div className="absolute mt-2 w-full bg-white rounded-xl shadow-2xl z-20 overflow-hidden border border-gray-100 text-left">
                {isSearching ? (
                  <div className="p-4 text-center text-gray-500">Searching national directory...</div>
                ) : searchResults.length > 0 ? (
                  <ul>
                    {searchResults.map((school) => (
                      <li 
                        key={school.id} 
                        className="border-b border-gray-50 last:border-0 hover:bg-slate-50 cursor-pointer transition p-4 flex items-center gap-4"
                        onClick={() => alert(`Redirecting to public profile of ${school.name}...`)}
                      >
                        <img src={school.logoUrl} alt={school.name} className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
                        <div>
                          <p className="font-semibold text-gray-900">{school.name}</p>
                          <p className="text-sm text-gray-500">{school.district}, {school.region} Region</p>
                        </div>
                        <div className="ml-auto">
                            {school.status === 'ACTIVE' ? (
                                <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Active</span>
                            ) : (
                                <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/20">Inactive</span>
                            )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center text-gray-500">No schools found matching "{searchQuery}"</div>
                )}
              </div>
            )}
          </div>

          {/* Quick Action Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            <div className="bg-white/95 backdrop-blur rounded-lg p-6 shadow-lg hover:shadow-xl transition cursor-pointer border-t-4 border-ghana-red">
                <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center mb-4 text-ghana-red">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">School Directory</h3>
                <p className="text-sm text-gray-500 mt-2">Browse the official list of accredited institutions nationwide.</p>
            </div>
            
            <div className="bg-white/95 backdrop-blur rounded-lg p-6 shadow-lg hover:shadow-xl transition cursor-pointer border-t-4 border-ghana-gold">
                 <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center mb-4 text-yellow-700">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Ministry News</h3>
                <p className="text-sm text-gray-500 mt-2">Latest updates on curriculum, exams, and holidays.</p>
            </div>

            <div className="bg-white/95 backdrop-blur rounded-lg p-6 shadow-lg hover:shadow-xl transition cursor-pointer border-t-4 border-ghana-green">
                 <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center mb-4 text-ghana-green">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">About EduGhana</h3>
                <p className="text-sm text-gray-500 mt-2">Learn about the centralized digital infrastructure initiative.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Announcements Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 border-l-4 border-slate-900 pl-4">Latest Ministry Announcements</h2>
        <div className="space-y-4">
          {MINISTRY_ANNOUNCEMENTS.map((announcement) => (
            <div key={announcement.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 transition group cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition">{announcement.title}</h3>
                  <p className="text-slate-600 mt-2">{announcement.summary}</p>
                </div>
                <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 whitespace-nowrap">
                  {announcement.date}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-500">View all archives &rarr;</button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-auto py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-xl">EduGhana OS</span>
                </div>
                <p className="text-slate-400 text-sm">
                    Empowering the next generation of Ghanaian leaders through digital transformation.
                </p>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#" className="hover:text-white">Ministry of Education</a></li>
                    <li><a href="#" className="hover:text-white">Ghana Education Service</a></li>
                    <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <p className="text-sm text-slate-400">
                    Ministry of Education Complex<br/>
                    Accra, Ghana<br/>
                    support@edughana.gov.gh
                </p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicGateway;
