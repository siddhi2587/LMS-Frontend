import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    // Toggle states for password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log("Signup attempt:", formData);
    };

    // Helper component for eye icon to avoid repetition
    const ToggleButton = ({ isVisible, onToggle }) => (
        <button
            type="button"
            className="password-toggle-btn"
            onClick={onToggle}
            style={{
                position: 'absolute',
                right: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                opacity: 0.6,
                padding: 0,
                display: 'flex',
                alignItems: 'center'
            }}
        >
            {isVisible ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
            )}
        </button>
    );

    return (
        <div className="auth-page-split">
            <div className="login-container-split">

                {/* LEFT SIDE: FORM */}
                <div className="login-form-side" style={{ padding: '20px 40px 20px' }}>
                    <div className="login-header" style={{ marginBottom: '20px' }}>
                        <h2>REGISTER</h2>
                        <p>Join us to start your learning journey</p>
                    </div>

                    <form className="auth-form-split" onSubmit={handleSubmit}>

                        {/* FULL NAME */}
                        <div className="input-group-split">
                            <span className="input-icon">👤</span>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Full Name"
                                className="input-split"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* EMAIL */}
                        <div className="input-group-split">
                            <span className="input-icon">📧</span>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                className="input-split"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* PASSWORD */}
                        <div className="input-group-split">
                            <span className="input-icon">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                className="input-split"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <ToggleButton isVisible={showPassword} onToggle={() => setShowPassword(!showPassword)} />
                        </div>

                        {/* CONFIRM PASSWORD */}
                        <div className="input-group-split">
                            <span className="input-icon">🔒</span>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                className="input-split"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <ToggleButton isVisible={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />
                        </div>

                        <button type="submit" className="btn-login-split">Register Now</button>

                        <div className="divider-split">
                            <span>Register with Others</span>
                        </div>

                        <div className="social-login-split">
                            <button type="button" className="btn-social-split google">
                                <svg className="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                Register with Google
                            </button>
                        </div>

                        <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '14px' }}>
                            Already have an account? <Link to="/login" style={{ color: '#667eea', fontWeight: 'bold' }}>Login</Link>
                        </div>
                    </form>
                </div>

                {/* RIGHT SIDE: VISUAL */}
                <div className="login-visual-side">
                    <div className="visual-content">
                        <div className="glass-card-visual">
                            <img
                                src="https://png.pngtree.com/png-vector/20240803/ourmid/pngtree-smiling-student-girl-with-backpack-and-books-clipart-illustration-png-image_13366155.png"
                                alt="Student Reading"
                                className="visual-img"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
