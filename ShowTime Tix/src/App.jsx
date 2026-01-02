import { useState } from 'react'
import axios from 'axios'
import Navbar from './Components/Navbar.jsx'
import Home from './Pages/Home.jsx'
import Footer from './Components/Footer.jsx'
import { Route, Routes } from 'react-router-dom'
import MovieDetails from './Pages/MovieDetails.jsx'
import SeatLayout from './Pages/SeatLayout.jsx'
import AdminDashboard from './Components/AdminDashboard.jsx'
import AuthModal from './Pages/AuthModal.jsx'
import GoogleCallback from './Components/GoogleCallback';
import ProtectedRoute from './Components/ProtectedRoute'; // ⚡ NEW IMPORT
import { AuthProvider } from './context/AuthContext.jsx'

const App = () => {
  const [Location, setLocation] = useState()
  const [OpenDropdown, setOpenDropdown] = useState(false);

  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url)
        const exactLocation = location.data.address
        setLocation(exactLocation)
        setOpenDropdown(false)
      } catch (error) {
        console.log("Error fetching location data:", error)
      }
    })
  }

  return (
    <div>
      <AuthProvider>
        <Navbar location={Location} getLocation={getLocation} OpenDropdown={OpenDropdown} setOpenDropdown={setOpenDropdown} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/select-seats" element={<SeatLayout />} />
        <Route path="/oauth2/callback" element={<GoogleCallback />} />
        <Route path="/login" element={<AuthModal onClose={() => window.history.back()} />} />

        {/* ⚡ SECURE ADMIN ROUTE */}
        {/* Using /* allows the AdminDashboard sidebar to switch between tabs internally */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
      </AuthProvider>
      
      <Footer />
    </div>
  )
}

export default App