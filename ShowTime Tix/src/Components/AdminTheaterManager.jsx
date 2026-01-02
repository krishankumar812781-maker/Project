import React, { useState } from 'react';
import { addTheater } from '../api';

const AdminTheaterManager = () => {
    const [theaterForm, setTheaterForm] = useState({ name: '', address: '', city: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addTheater(theaterForm);
            alert("Theater added successfully!");
            setTheaterForm({ name: '', address: '', city: '' });
        } catch (err) { alert("Error adding theater"); }
    };

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-[#DC143C] pl-4">Theater Operations</h2>
            <form onSubmit={handleSubmit} className="max-w-lg space-y-4 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <input 
                    type="text" placeholder="Theater Name" className="w-full p-3 border rounded focus:border-[#DC143C] outline-none"
                    value={theaterForm.name} onChange={(e) => setTheaterForm({...theaterForm, name: e.target.value})}
                />
                <input 
                    type="text" placeholder="Address" className="w-full p-3 border rounded focus:border-[#DC143C] outline-none"
                    value={theaterForm.address} onChange={(e) => setTheaterForm({...theaterForm, address: e.target.value})}
                />
                <input 
                    type="text" placeholder="City" className="w-full p-3 border rounded focus:border-[#DC143C] outline-none"
                    value={theaterForm.city} onChange={(e) => setTheaterForm({...theaterForm, city: e.target.value})}
                />
                <button type="submit" className="bg-[#DC143C] text-white px-6 py-3 rounded font-bold hover:bg-red-700 w-full transition-colors">
                    Create Theater
                </button>
            </form>
        </div>
    );
};

export default AdminTheaterManager;