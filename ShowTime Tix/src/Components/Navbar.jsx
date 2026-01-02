import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Film, Search, Menu } from "lucide-react";
import { IoCartOutline } from "react-icons/io5";
import AuthModal from "../Pages/AuthModal"; 
import { useAuth } from "../context/AuthContext"; 

const Navbar = () => {
  const navigate = useNavigate();
  // ⚡ Added 'loading' here to prevent the UI from "guessing" the auth state
  const { user, logout, loading } = useAuth(); 
  
  const [isAuthOpen, setIsAuthOpen] = useState(false); 
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/search?title=${searchQuery}`);
      setSearchQuery(""); 
    }
  };

  return (
    <div className='bg-white shadow-md sticky top-0 z-40'>
      <div className='max-w-7xl mx-auto flex justify-between items-center h-20 px-4'>
        
        {/* Logo Section */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <Film size={32} className="text-[#DC143C]" />
            <div className="font-black text-2xl text-gray-900 tracking-tighter">SHOWTIME TIX</div>
          </Link>
        </div>

        {/* Search & Actions Section */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex border border-gray-200 rounded-lg px-4 py-2 w-80 items-center gap-3 bg-gray-50 focus-within:border-[#DC143C] transition-all">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for Movies..." 
              className="bg-transparent w-full outline-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>

          <div className="flex items-center gap-5">
             <Link to="/cart" className="relative text-gray-700 hover:text-[#DC143C]">
              <IoCartOutline size={28} />
              <span className="bg-[#DC143C] text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white absolute -top-2 -right-2">0</span>
            </Link>

            {/* ⚡ FIRST PRINCIPLE: Wait for loading to finish before rendering Auth Buttons */}
            {loading ? (
              <div className="w-24 h-8 bg-gray-100 animate-pulse rounded-md"></div>
            ) : user ? (
              <div className="flex items-center gap-4">
                {user.roles.includes('ROLE_ADMIN') && (
                  <Link to="/admin" className="text-sm font-bold text-[#DC143C] hover:text-red-700 uppercase tracking-wider">
                    Admin Panel
                  </Link>
                )}
                
                <button 
                  onClick={logout} 
                  className="text-sm font-bold border-2 border-gray-800 px-4 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition-all"
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="bg-[#DC143C] text-white text-sm font-bold px-6 py-2 rounded-md hover:bg-red-700 transition-all shadow-lg shadow-red-100"
              >
                SIGN IN
              </button>
            )}

            <Menu className="lg:hidden cursor-pointer text-gray-700" />
          </div>
        </div>
      </div>

      {isAuthOpen && <AuthModal onClose={() => setIsAuthOpen(false)} />}
    </div>
  );
};

export default Navbar;