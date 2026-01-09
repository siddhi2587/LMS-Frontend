import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
            <div className="container nav-inner">
                <Link to="/" className="nav-logo">
                    <img src="https://www.linkcode.in/assets/img/logo/linklogo.png" alt="LinkCode Logo" className="site-logo" />
                </Link>

                <ul className={`nav-links ${isOpen ? "open" : ""}`}>
                    <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
                    <li><Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link></li>
                    <li><Link to="/training" onClick={() => setIsOpen(false)}>Training</Link></li>
                    <li><Link to="/courses" onClick={() => setIsOpen(false)}>Courses</Link></li>
                    <li><Link to="/placements" onClick={() => setIsOpen(false)}>Placements</Link></li>
                    <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link></li>
                    <li className="mobile-only"><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
                    <li className="mobile-only"><Link to="/signup" onClick={() => setIsOpen(false)}>Register</Link></li>
                </ul>

                <div className="nav-actions">
                    <Link to="/login" className="nav-link-v2 desktop-only">Login</Link>
                    <Link to="/signup" className="nav-cta desktop-only">Register</Link>
                    <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
