import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-inner">
                <div className="footer-col brand-col">
                    <img src="https://www.linkcode.in/assets/img/logo/linklogo.png" alt="LinkCode" className="footer-logo" />
                    <p className="footer-brief">
                        Linkcode Technologies is Pune's No. 1 IT training and placement institute, committed to shaping careers and bridging the gap between talent and opportunity.
                    </p>
                    <div className="social-links">
                        <a href="https://www.instagram.com/linkcodetechnologies" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </a>
                        <a href="https://wa.me/919604430489" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884 0 2.225.569 3.445 1.694 5.397l-1.119 4.088 4.212-1.104zm12.363-2.313c-.28-.141-1.654-.816-1.91-.908-.256-.092-.441-.137-.627.141-.186.279-.72.908-.883 1.093-.163.184-.325.207-.605.065-.279-.141-1.18-.435-2.247-1.387-.83-.741-1.39-1.656-1.553-1.938-.163-.282-.017-.434.122-.573.125-.124.28-.328.419-.492.141-.164.186-.279.28-.466.094-.186.046-.35-.023-.492-.07-.141-.627-1.512-.858-2.07-.225-.544-.453-.471-.627-.48h-.534c-.186 0-.488.07-.744.351-.256.281-.976.954-.976 2.327s1.001 2.699 1.14 2.887c.14.188 1.968 3.006 4.767 4.213.666.287 1.187.459 1.592.587.669.213 1.278.183 1.759.11.536-.081 1.654-.675 1.887-1.326.232-.651.232-1.21.163-1.325-.07-.116-.256-.185-.535-.326z" />
                            </svg>
                        </a>
                        <a href="https://www.linkedin.com/company/linkcode-technologies" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                            </svg>
                        </a>
                        <a href="https://www.youtube.com/@rahulahire0708" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <div className="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                        <li><Link to="/training">Technical Training</Link></li>
                        <li><Link to="/training">LSDP Program</Link></li>
                        <li><Link to="/courses">Testimonials</Link></li>
                        <li><Link to="/placements">Placements</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>Courses</h3>
                    <ul>
                        <li><Link to="/courses">Java Full stack</Link></li>
                        <li><Link to="/courses">Python Full Stack</Link></li>
                        <li><Link to="/courses">MEAN / MERN Stack</Link></li>
                        <li><Link to="/courses">Mobile App Development</Link></li>
                        <li><Link to="/courses">Devops Development</Link></li>
                        <li><Link to="/courses">Explore More</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>Contact</h3>
                    <p>OFFICE NO.12, 3RD FLOOR, BARVE MEMORIAL COMPLEX, OPPOSITE TO PANCHALI HOTEL, JM ROAD, SHIVAJINAGAR, PUNE, 411005.</p>
                    <p className="contact-item">📞 <a href="tel:+919604430489">+91 9604430489</a></p>
                    <p className="contact-item">📞 <a href="tel:+917057336919">+91 7057336919</a></p>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>Copyright © {new Date().getFullYear()} LinkCode All Rights Reserved</p>
                </div>
            </div>
        </footer>
    );
}
