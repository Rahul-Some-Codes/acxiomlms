import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [credentials, setCredentials] = useState({
        email: '',
        password: '',
        selectedRole: 'user' // Default to user role as requested
    });

    // Check if session tokens already exist
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const role = localStorage.getItem('role');
            redirectUser(role);
        }
    }, []);

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    // Redirection routing map based on your chart layout rules
    const redirectUser = (role) => {
        if (role === 'admin') {
            navigate('/admin'); // Admin Home Page
        } else if (role === 'user') {
            navigate('/user');  // User Home Page
        } else {
            navigate('/user');
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            const { email, password, selectedRole } = credentials;

            // 1. HARDCODED ADMIN VALIDATION RULE
            if (selectedRole === 'admin') {
                if (email === 'admin@axcion' && password === 'admin') {
                    localStorage.setItem('token', 'mock-admin-jwt-token-axcion-12345');
                    localStorage.setItem('role', 'admin');
                    localStorage.setItem('user_name', 'System Admin');
                    
                    toast.success("Welcome back, Chief Admin! 📚");
                    setTimeout(() => redirectUser('admin'), 1000);
                    setLoading(false);
                    return;
                } else {
                    toast.error("Invalid Admin Credentials! Use admin@axcion / admin");
                    setLoading(false);
                    return;
                }
            }

            // 2. DYNAMIC REGULAR USER VALIDATION RULE
            if (selectedRole === 'user') {
                const registeredUsers = JSON.parse(localStorage.getItem('lms_users') || '[]');
                const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

                if (foundUser) {
                    localStorage.setItem('token', 'mock-user-jwt-token-axcion-67890');
                    localStorage.setItem('role', 'user');
                    localStorage.setItem('user_name', foundUser.name);
                    
                    toast.success(`Success! Welcome back ${foundUser.name} 🚀`);
                    setTimeout(() => redirectUser('user'), 1000);
                } else {
                    toast.error("Invalid Email, Password or Role selection!");
                }
            }
            setLoading(false);
        }, 600);
    };

    return (
        <div className="auth-container">
            <Toaster position="top-center" reverseOrder={false} />
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Library Management System 👋</h2>
                    <p className="auth-subtitle">Login to your account to continue</p>
                </div>

                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="text" // Kept text to allow admin@axcion easily without strict format blocks
                            name="email"
                            placeholder="Enter your email"
                            className="auth-input"
                            value={credentials.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            className="auth-input"
                            value={credentials.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Login Role</label>
                        <select
                            name="selectedRole"
                            className="auth-input select-input"
                            value={credentials.selectedRole}
                            onChange={handleChange}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login Account'}
                    </button>
                </form>

                <p className="auth-footer">
                    New here? <span style={{cursor:'pointer', color:'#007bff'}} onClick={() => navigate('/register')} className="auth-link">Create an account</span>
                </p>
            </div>
        </div>
    );
};

export default Login;