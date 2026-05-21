import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar'; 
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';



import Admin from './pages/Admin';
import User from './pages/User';

// Updated Protected Route with shorthand role configurations
const ProtectedRoute = ({ children, allowedRole }) => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token) return <Navigate to="/login" />;
    if (allowedRole && role !== allowedRole) return <Navigate to="/login" />;

    return children;
};

function App() {
    return (
        <>
            <Navbar />
            <div className="main-content">
                <Routes>
                    {/* Basic Authentication & Entry Gateways */}
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    
                    {/* 👑 Admin Infrastructure Route */}
                    <Route path="/admin" element={
                        <ProtectedRoute allowedRole="admin">
                            <Admin />
                        </ProtectedRoute>
                    } />

                    {/* 👨‍🎓 User Self Service Route */}
                    <Route path="/user" element={
                        <ProtectedRoute allowedRole="user">
                            <User />
                        </ProtectedRoute>
                    } />

                    {/* Safe Fallback Route Redirector */}
                    <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
            </div>
        </>
    );
}

export default App;