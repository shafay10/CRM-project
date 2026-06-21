import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { UserPlus, User, Mail, Lock, ArrowRight, Sparkles, Shield } from 'lucide-react';
import axios from 'axios';
import './Auth.css';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
            toast.success('Account created! Please login.');
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    // Password strength indicator
    const getPasswordStrength = () => {
        if (password.length === 0) return { level: 0, text: '', color: '' };
        if (password.length < 4) return { level: 1, text: 'Weak', color: '#ef4444' };
        if (password.length < 6) return { level: 2, text: 'Fair', color: '#f59e0b' };
        if (password.length < 8) return { level: 3, text: 'Good', color: '#3b82f6' };
        return { level: 4, text: 'Strong', color: '#10b981' };
    };

    const strength = getPasswordStrength();

    return (
        <div className="auth-page">
            {/* Animated background elements */}
            <div className="auth-bg-orb auth-bg-orb-1"></div>
            <div className="auth-bg-orb auth-bg-orb-2"></div>
            <div className="auth-bg-orb auth-bg-orb-3"></div>
            <div className="auth-bg-grid"></div>

            <div className="auth-container">
                {/* Left Panel - Branding */}
                <div className="auth-brand-panel auth-brand-panel-signup">
                    <div className="auth-brand-content">
                        <div className="auth-brand-icon">
                            <Sparkles size={32} />
                        </div>
                        <h1 className="auth-brand-title">Lead CRM</h1>
                        <p className="auth-brand-subtitle">
                            Join thousands of sales teams who trust Lead CRM 
                            to manage their leads and accelerate revenue growth.
                        </p>
                        <div className="auth-brand-features">
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Free to get started</span>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>No credit card required</span>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Collaborate with your team</span>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-dot"></div>
                                <span>Secure & encrypted data</span>
                            </div>
                        </div>

                        <div className="auth-trust-badge">
                            <Shield size={18} />
                            <span>Your data is protected with enterprise-grade security</span>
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
                            <div className="auth-icon-badge auth-icon-badge-green">
                                <UserPlus size={22} />
                            </div>
                            <h2 className="auth-form-title">Create Account</h2>
                            <p className="auth-form-desc">Get started with your free account</p>
                        </div>

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="auth-input-group">
                                <label className="auth-label" htmlFor="signup-name">Full Name</label>
                                <div className="auth-input-wrapper">
                                    <User size={18} className="auth-input-icon" />
                                    <input
                                        id="signup-name"
                                        type="text"
                                        required
                                        className="auth-input"
                                        placeholder="Muhammad Ahmed"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="auth-input-group">
                                <label className="auth-label" htmlFor="signup-email">Email Address</label>
                                <div className="auth-input-wrapper">
                                    <Mail size={18} className="auth-input-icon" />
                                    <input
                                        id="signup-email"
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
                                <label className="auth-label" htmlFor="signup-password">Password</label>
                                <div className="auth-input-wrapper">
                                    <Lock size={18} className="auth-input-icon" />
                                    <input
                                        id="signup-password"
                                        type="password"
                                        required
                                        className="auth-input"
                                        placeholder="Minimum 6 characters"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                                {/* Password Strength Bar */}
                                {password.length > 0 && (
                                    <div className="auth-password-strength">
                                        <div className="auth-strength-bars">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div
                                                    key={i}
                                                    className="auth-strength-bar"
                                                    style={{
                                                        backgroundColor: i <= strength.level ? strength.color : '#1e293b',
                                                    }}
                                                ></div>
                                            ))}
                                        </div>
                                        <span className="auth-strength-text" style={{ color: strength.color }}>
                                            {strength.text}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="auth-input-group">
                                <label className="auth-label" htmlFor="signup-confirm">Confirm Password</label>
                                <div className="auth-input-wrapper">
                                    <Lock size={18} className="auth-input-icon" />
                                    <input
                                        id="signup-confirm"
                                        type="password"
                                        required
                                        className="auth-input"
                                        placeholder="Re-enter your password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                                {confirmPassword.length > 0 && password !== confirmPassword && (
                                    <p className="auth-error-hint">Passwords do not match</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                className="auth-submit-btn auth-submit-btn-green"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="auth-spinner"></div>
                                ) : (
                                    <>
                                        Create Account
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>Already have an account?</span>
                        </div>

                        <Link to="/login" className="auth-alt-link">
                            Sign in instead
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;