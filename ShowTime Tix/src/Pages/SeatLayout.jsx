import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const SeatLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { date, theater, time } = location.state || {};

  const [selectedSeats, setSelectedSeats] = useState([]);

  const seats = [
    ["A1","A2","A3","A4","A5","A6","A7","A8"],
    ["B1","B2","B3","B4","B5","B6","B7","B8"],
    ["C1","C2","C3","C4","C5","C6","C7","C8"],
    ["D1","D2","D3","D4","D5","D6","D7","D8"],
  ];

  const toggleSeat = (seat) => {
    setSelectedSeats(prev =>
      prev.includes(seat)
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    );
  };

  return (
    <div className="w-[95%] md:w-[80%] mx-auto py-10">

      {/* 🔙 Elegant Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 px-4 py-2 mb-6 
        rounded-full border border-gray-300 bg-white text-gray-700 
        hover:bg-gray-200 hover:shadow-md transition-all duration-200"
      >
        ← Back
      </button>

      {/* Movie Header Info */}
      <div className="mb-8 border border-gray-200 shadow-md p-6 rounded-xl bg-white">
        <h1 className="text-2xl font-semibold text-gray-900">Select Your Seats</h1>
        <p className="text-gray-600 mt-1">
          🎬 {theater} | 📅 {date} | ⏰ {time}
        </p>
      </div>

      {/* Screen Banner */}
      <div className="text-center font-semibold text-gray-600 mb-10">
        <div className="bg-gray-200 text-gray-700 py-2 rounded-md inline-block px-10 mb-3 shadow-inner">
          SCREEN THIS WAY
        </div>
      </div>

      {/* Seat Grid */}
      <div className="flex flex-col gap-5 items-center">
        {seats.map((row, index) => (
          <div key={index} className="flex gap-3 justify-center">
            {row.map(seat => {
              const isSelected = selectedSeats.includes(seat);

              return (
                <button
                  key={seat}
                  onClick={() => toggleSeat(seat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition border
                    ${
                      isSelected
                        ? "bg-red-500 text-white border-red-500 shadow-md scale-105"
                        : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                    }
                  `}
                >
                  {seat}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Bar Summary */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t py-4 px-8 
      flex justify-between items-center shadow-lg">
        <div className="font-medium text-gray-700">
          {selectedSeats.length > 0 ? (
            <>
              🎟️ {selectedSeats.length} Seat(s) Selected:
              <span className="text-red-500 font-semibold"> {selectedSeats.join(", ")}</span>
            </>
          ) : (
            "No seats selected"
          )}
        </div>

        <button
          disabled={selectedSeats.length === 0}
          className={`px-8 py-2 rounded-lg font-bold transition 
          ${
            selectedSeats.length === 0
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-red-500 text-white hover:bg-red-600 shadow-md"
          }`}
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default SeatLayout;
