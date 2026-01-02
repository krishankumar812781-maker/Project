import { useState, useEffect } from 'react';
import api from '../api'; // FIXED: Added 'api' before 'from'

const AdminSeatingManager = () => {
    const [screens, setScreens] = useState([]);
    const [selection, setSelection] = useState({
        screenId: '',
        rows: 5,
        cols: 10,
        type: 'REGULAR'
    });
    const [loading, setLoading] = useState(false);

    // Fetch screens to link seats to
    useEffect(() => {
        const fetchScreens = async () => {
            try {
                // Adjust this endpoint based on your ScreenController
                const res = await api.get('/screens'); 
                setScreens(res.data);
            } catch (err) {
                console.error("Failed to fetch screens");
            }
        };
        fetchScreens();
    }, []);

    const handleGenerateAndSave = async (e) => {
        e.preventDefault();
        if (!selection.screenId) return alert("Please select a screen first!");

        setLoading(true);
        try {
            const generatedSeats = [];
            const rowLabels = "ABCDEFGHIJ".split(""); // Supporting up to 10 rows

            // Generate SeatInfo list based on rows/cols
            for (let r = 0; r < selection.rows; r++) {
                for (let c = 1; c <= selection.cols; c++) {
                    generatedSeats.push({
                        seatNumber: `${rowLabels[r]}${c}`, // e.g., A1, A2...
                        seatType: selection.type
                    });
                }
            }

            // Construct the SeatRequestDto matching your backend
            const payload = {
                screenId: parseInt(selection.screenId),
                seats: generatedSeats
            };

            // Using the /api/seats path you specified for the SeatController
            await api.post('/api/seats', payload); 
            alert(`Successfully generated ${generatedSeats.length} seats for Screen ${selection.screenId}`);
            
            // Optional: Reset form after success
            setSelection({ ...selection, screenId: '' });
        } catch (err) {
            console.error(err);
            alert("Failed to save seats. Check backend logs.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 bg-white">
            <h2 className="text-2xl font-black mb-6 text-gray-800 border-l-4 border-[#DC143C] pl-4 uppercase">
                Seat <span className="text-[#DC143C]">Generator</span>
            </h2>

            <form onSubmit={handleGenerateAndSave} className="max-w-2xl bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
                <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">Target Screen</label>
                    <select 
                        className="w-full p-3 border rounded-lg bg-white focus:border-[#DC143C] outline-none"
                        value={selection.screenId}
                        onChange={(e) => setSelection({...selection, screenId: e.target.value})}
                        required
                    >
                        <option value="">-- Select Screen --</option>
                        {screens.map(s => (
                            <option key={s.id} value={s.id}>{s.name} ({s.screenType})</option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-600 mb-2">Number of Rows</label>
                        <input 
                            type="number" min="1" max="10" 
                            className="w-full p-3 border rounded-lg focus:border-[#DC143C] outline-none"
                            value={selection.rows}
                            onChange={(e) => setSelection({...selection, rows: e.target.value})}
                        />
                        <p className="text-[10px] text-gray-400 mt-1">Max 10 rows (A-J)</p>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-600 mb-2">Seats Per Row</label>
                        <input 
                            type="number" min="1" max="20"
                            className="w-full p-3 border rounded-lg focus:border-[#DC143C] outline-none"
                            value={selection.cols}
                            onChange={(e) => setSelection({...selection, cols: e.target.value})}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">Seat Category</label>
                    <select 
                        className="w-full p-3 border rounded-lg bg-white focus:border-[#DC143C] outline-none"
                        value={selection.type}
                        onChange={(e) => setSelection({...selection, type: e.target.value})}
                    >
                        <option value="REGULAR">REGULAR</option>
                        <option value="PREMIUM">PREMIUM</option>
                        <option value="RECLINER">RECLINER</option>
                    </select>
                </div>

                <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                    <p className="text-xs text-red-700">
                        <strong>Preview:</strong> This will create <strong>{selection.rows * selection.cols}</strong> seats 
                        ranging from {selection.rows > 0 ? "A1" : "N/A"} to {String.fromCharCode(64 + parseInt(selection.rows))}{selection.cols}.
                    </p>
                </div>

                <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#DC143C] text-white py-4 rounded-xl font-black tracking-widest hover:bg-red-700 transition-all shadow-lg disabled:bg-gray-300"
                >
                    {loading ? "GENERATING..." : "CONFIRM & GENERATE SEATS"}
                </button>
            </form>
        </div>
    );
};

export default AdminSeatingManager;