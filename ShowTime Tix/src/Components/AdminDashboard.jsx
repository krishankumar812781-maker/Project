import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // ⚡ Hook into our Global Auth State
import AdminAddMovie from './AdminAddMovie';
import AdminTheaterManager from './AdminTheaterManager';
import AdminScreenManager from './AdminScreenManager';
import AdminSeatingManager from './AdminSeatingManager';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('movies');
    const { logout } = useAuth(); // ⚡ Use the logout from Context

    const renderContent = () => {
        switch(activeTab) {
            case 'movies': return <AdminAddMovie />;
            case 'theaters': return <AdminTheaterManager />;
            case 'screens': return <AdminScreenManager />;
            case 'seating': return <AdminSeatingManager />;
            default: return <AdminAddMovie />;
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* Sidebar - Crimson Red Theme */}
            <div className="w-72 bg-[#DC143C] text-white flex flex-col shadow-2xl">
                <div className="p-8 text-3xl font-black tracking-tighter border-b border-red-500">
                    SHOWTIME <span className="text-red-200">TIX</span>
                </div>
                
                <nav className="flex-1 mt-8">
                    {['movies', 'theaters', 'screens', 'seating'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`w-full text-left px-8 py-5 text-lg font-medium transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-[#DC143C] shadow-inner font-bold' 
                                : 'hover:bg-red-700'
                            }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)} Management
                        </button>
                    ))}
                </nav>

                <div className="p-8 border-t border-red-500">
                    <button 
                        className="text-red-200 hover:text-white transition-colors font-medium" 
                        onClick={logout} // ⚡ Clean and simple
                    >
                        Logout Admin
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto bg-gray-50">
                {renderContent()}
            </div>
        </div>
    );
};

export default AdminDashboard;