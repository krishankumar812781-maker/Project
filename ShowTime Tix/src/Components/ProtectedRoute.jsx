import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const ProtectedAdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation(); // ⚡ Remembers where the user wanted to go

    // 1. ⚡ THE "PAUSE"
    // While loading is true, we show nothing (or a spinner). 
    // This prevents the "Auto-Redirect" from firing too early.
    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#DC143C]"></div>
            </div>
        );
    }

    // 2. ⚡ THE "TRUTH" CHECK
    // Only after loading is finished do we check the user object.
    if (!user || !user.roles.includes('ROLE_ADMIN')) {
        // We send them to home, but we can store the 'admin' path in state 
        // if we wanted to redirect them back after they login.
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    // 3. ⚡ THE "ACCESS"
    return children;
};

export default ProtectedAdminRoute;