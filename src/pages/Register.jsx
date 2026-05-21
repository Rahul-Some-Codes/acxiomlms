import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 🚀 Added router navigation
import { toast, Toaster } from 'react-hot-toast';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate(); // 🔄 Navigation hook initialized
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle direct registration and database push
    const handleRegister = (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            // Check if user already exists in local storage database
            const existingUsers = JSON.parse(localStorage.getItem('lms_users') || '[]');
            const userExists = existingUsers.some(user => user.email === formData.email);

            if (userExists) {
                toast.error("This email address is already registered! ⚠️");
                setLoading(false);
                return;
            }

            // Append new user structure assigning default profile role as 'user'
            const newUserObject = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: 'user' // Default role matching our authentication matrix
            };

            existingUsers.push(newUserObject);
            localStorage.setItem('lms_users', JSON.stringify(existingUsers));

            toast.success("Account created successfully! 🎉");
            
            // 🔄 Empty form states immediately
            setFormData({
                name: '',
                email: '',
                password: ''
            });

            // Redirects to standard clean login terminal route after clear window toast
            setTimeout(() => {
                navigate('/login'); 
            }, 800);
            
            setLoading(false);
        }, 600);
    };

    return (
        <div className="auth-container">
            <Toaster position="top-center" reverseOrder={false} />
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Library Management System 📚</h2>
                    <p className="auth-subtitle">Create your new system access portal key</p>
                </div>
                
                <form className="auth-form" onSubmit={handleRegister}>
                    <div className="input-group">
                        <label>User Identity Display Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter full identity name"
                            className="auth-input"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>System Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="student@mail.com"
                            className="auth-input"
                            value={formData.email}
                            onChange={formData.email ? formData.email.toLowerCase() : formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Secure Key Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            className="auth-input"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Creating Infrastructure Profile...' : 'Register Account'}
                    </button>
                </form>

                {/* 🔗 FIX: Ab yahan click karte hi navigate logic use hoga */}
                <p className="auth-footer">
                    Already have an account?{' '}
                    <span 
                        className="auth-link" 
                        style={{ cursor: 'pointer', color: '#0284c7', fontWeight: '600' }} 
                        onClick={() => navigate('/login')}
                    >
                        Login Here
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Register;