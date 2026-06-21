import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { LogIn, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            toast.success('Logged in successfully!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            {/* Animated background elements */}
            <div className="auth-bg-orb auth-bg-orb-1"></div>
            <div className="auth-bg-orb auth-bg-orb-2"></div>
            <div className="auth-bg-orb auth-bg-orb-3"></div>
            <div className="auth-bg-grid"></div>

            <div className="auth-container">
                {/* Left Panel - Branding */}
                <div className="auth-brand-panel">
                    <div className="auth-brand-content">
                        <div className="auth-brand-icon">
                            <Sparkles size={32} />
                        </div>
                        <h1 className="auth-brand-title">Lead CRM</h1>
                        <p className="auth-brand-subtitle">
                            Streamline your sales pipeline, manage leads effortlessly, 
                            and close deals faster with our intelligent CRM platform.
                        </p>
                        <div className="auth-brand-features">
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Real-time lead tracking</span>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Automated follow-ups</span>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Advanced analytics dashboard</span>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Role-based access control</span>
                            </div>
                        </div>
                    </div>
                    <div className="auth-brand-footer">
                        <p>© 2026 Lead CRM. All rights reserved.</p>
                    </div>
                </div>

                {/* Right Panel - Form */}
                <div className="auth-form-panel">
                    <div className="auth-form-wrapper">
                        <div className="auth-form-header">
                            <div className="auth-icon-badge">
                                <LogIn size={22} />
                            </div>
                            <h2 className="auth-form-title">Welcome back</h2>
                            <p className="auth-form-desc">Sign in to access your dashboard</p>
                        </div>

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="auth-input-group">
                                <label className="auth-label" htmlFor="login-email">Email Address</label>
                                <div className="auth-input-wrapper">
                                    <Mail size={18} className="auth-input-icon" />
                                    <input
                                        id="login-email"
                                        type="email"
                                        required
                                        className="auth-input"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="auth-input-group">
                                <label className="auth-label" htmlFor="login-password">Password</label>
                                <div className="auth-input-wrapper">
                                    <Lock size={18} className="auth-input-icon" />
                                    <input
                                        id="login-password"
                                        type="password"
                                        required
                                        className="auth-input"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="auth-spinner"></div>
                                ) : (
                                    <>
                                        Sign In
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>New to Lead CRM?</span>
                        </div>

                        <Link to="/signup" className="auth-alt-link">
                            Create an account
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;