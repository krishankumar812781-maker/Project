import React, { useState, useEffect } from 'react';
import { getAllTheaters, addScreen } from '../api';

const AdminScreenManager = () => {
    const [theaters, setTheaters] = useState([]);
    const [screenForm, setScreenForm] = useState({
        name: '',
        screenType: 'REGULAR', // Default value
        theaterId: ''
    });
    const [loading, setLoading] = useState(false);

    // Fetch existing theaters so the admin can choose one
    useEffect(() => {
        const fetchTheaters = async () => {
            try {
                const res = await getAllTheaters();
                setTheaters(res.data);
            } catch (err) {
                console.error("Failed to load theaters");
            }
        };
        fetchTheaters();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!screenForm.theaterId) return alert("Please select a theater!");
        
        setLoading(true);
        try {
            // Sends ScreenRequestDto to backend
            await addScreen(screenForm);
            alert(`Screen "${screenForm.name}" added successfully!`);
            setScreenForm({ name: '', screenType: 'REGULAR', theaterId: '' });
        } catch (err) {
            alert("Error adding screen. Ensure the theater ID is valid.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 bg-white">
            <h2 className="text-2xl font-black mb-6 text-gray-800 border-l-4 border-[#DC143C] pl-4 uppercase">
                Screen <span className="text-[#DC143C]">Configuration</span>
            </h2>

            <form onSubmit={handleSubmit} className="max-w-xl space-y-6 bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
                <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">Select Theater</label>
                    <select 
                        className="w-full p-3 border rounded-lg bg-white outline-none focus:border-[#DC143C]"
                        value={screenForm.theaterId}
                        onChange={(e) => setScreenForm({...screenForm, theaterId: e.target.value})}
                        required
                    >
                        <option value="">-- Choose a Theater --</option>
                        {theaters.map(t => (
                            <option key={t.id} value={t.id}>{t.name} ({t.city})</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">Screen Name</label>
                    <input 
                        type="text" placeholder="e.g. Audi 1 or IMAX Premium" 
                        className="w-full p-3 border rounded-lg bg-white outline-none focus:border-[#DC143C]"
                        value={screenForm.name}
                        onChange={(e) => setScreenForm({...screenForm, name: e.target.value})}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">Screen Type</label>
                    <select 
                        className="w-full p-3 border rounded-lg bg-white outline-none focus:border-[#DC143C]"
                        value={screenForm.screenType}
                        onChange={(e) => setScreenForm({...screenForm, screenType: e.target.value})}
                    >
                        <option value="REGULAR">REGULAR</option>
                        <option value="IMAX">IMAX</option>
                        <option value="3D">3D</option>
                        <option value="GOLD">GOLD CLASS</option>
                    </select>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-[#DC143C] text-white py-4 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg disabled:bg-gray-400"
                >
                    {loading ? "Adding Screen..." : "ADD SCREEN TO THEATER"}
                </button>
            </form>
        </div>
    );
};

export default AdminScreenManager;