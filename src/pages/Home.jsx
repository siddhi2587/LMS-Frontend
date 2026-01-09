import { Link } from "react-router-dom";

const stats = [
    { value: "15+", label: "Years", color: "#1a73e8" },
    { value: "20K+", label: "Students Trained", color: "#34c759" },
    { value: "60LPA+", label: "Highest Package Received", color: "#1a73e8" },
    { value: "5K+", label: "Students Placed", color: "#34c759" }
];

export default function Home() {
    return (
        <div className="home-page-v2">
            <section className="hero-v2">
                <div className="container hero-inner">
                    <div className="hero-content">
                        <span className="badge-promo">100% Placement Assistance</span>
                        <h1>
                            Leading <span className="blue-text">IT Training Institute</span> in Pune,
                            <br />Assured job placement in top MNC's
                        </h1>
                        <p className="hero-desc">
                            As Pune's leading IT training institute, we provide industry-relevant
                            courses designed to enhance your technical skills. With assured job
                            placement in top MNC's, we help you secure a successful career in the IT industry.
                        </p>

                        <div className="hero-actions">
                            <Link to="/courses" className="btn-explore">EXPLORE COURSES</Link>
                            <div className="hero-contact">
                                <span className="phone-icon">📞</span>
                                <div className="phone-info">
                                    <a href="tel:9604430489"><small>Have any Question?</small></a>
                                    <a href="tel:9604430489"><strong>960-443-0489</strong></a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hero-image-container">
                        <img
                            src="https://img.freepik.com/free-photo/horizontal-shot-young-attractive-caucasian-female-white-casual-clothes-spectacles-holding-notebook-penil-hands_176532-9670.jpg?semt=ais_hybrid&w=740&q=80"
                            alt="Student"
                            className="hero-model"
                        />
                        {/* Floating Status Cards */}
                        <div className="floating-stat stat-1">
                            <div className="stat-icon green">👥</div>
                            <div className="stat-text">
                                <small>Total Students</small>
                                <strong>15K</strong>
                            </div>
                        </div>
                        <div className="floating-stat stat-2">
                            <div className="stat-icon purple">🎓</div>
                            <div className="stat-text">
                                <small>Complete Graduation</small>
                                <strong>34K</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="stats-row container">
                <div className="stats-grid-v2">
                    {stats.map((s, i) => (
                        <div key={i} className="stat-card-v2" style={{ backgroundColor: s.color }}>
                            <h3>{s.value}</h3>
                            <p>{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="steps-to-success">
                <div className="container">
                    <div className="section-header-centered">
                        <span className="badge-outline-alt">From Vision to Victory</span>
                        <h2>Steps To <span className="text-primary">Success</span></h2>
                    </div>

                    <div className="steps-grid">
                        <div className="success-step-card">
                            <div className="step-number-badge">01</div>
                            <h3>Programming Fundamentals</h3>
                            <ul>
                                <li>C Programming</li>
                                <li>C++</li>
                                <li>Data Structures & Algorithms</li>
                            </ul>
                        </div>
                        <div className="success-step-card">
                            <div className="step-number-badge">02</div>
                            <h3>Full Stack Development</h3>
                            <ul>
                                <li>Java - Core & Advance</li>
                                <li>Python - Core & Advance</li>
                                <li>Angular / React</li>
                                <li>Node.js</li>
                                <li>Web & Mobile Projects</li>
                                <li>Internship</li>
                            </ul>
                        </div>
                        <div className="success-step-card">
                            <div className="step-number-badge">03</div>
                            <h3>Project Based Learning</h3>
                            <ul>
                                <li>Projects Mobile / web</li>
                                <li>Application Internship</li>
                                <li>Real-world Case Studies</li>
                            </ul>
                        </div>
                        <div className="success-step-card">
                            <div className="step-number-badge">04</div>
                            <h3>Real Time Application</h3>
                            <ul>
                                <li>Deploy Real-Time Projects</li>
                                <li>Hosting Server</li>
                                <li>AWS & DevOps</li>
                                <li>LinkedIn & GitHub Optimization</li>
                                <li>Resume Building</li>
                                <li>Mock Interviews & HR</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="project-learning container">
                <div className="section-header-centered">
                    <h2>Project Based <span className="text-primary">Learning</span></h2>
                </div>

                <div className="learning-path-wrap">
                    <div className="path-line-dotted"></div>
                    <div className="learning-grid">
                        <div className="learning-step">
                            <div className="step-icon-box">💼</div>
                            <h4>Internship of 6 months</h4>
                        </div>
                        <div className="learning-step">
                            <div className="step-icon-box">💻</div>
                            <h4>Work on Live Project</h4>
                        </div>
                        <div className="learning-step">
                            <div className="step-icon-box">🤝</div>
                            <h4>Work on Client's Project</h4>
                        </div>
                        <div className="learning-step">
                            <div className="step-icon-box">💰</div>
                            <h4>Internship with Stipend</h4>
                        </div>
                        <div className="learning-step">
                            <div className="step-icon-box">🎓</div>
                            <h4>Internship Certificate</h4>
                        </div>
                    </div>
                </div>
            </section>

            <section className="home-testimonials">
                <div className="container">
                    <div className="testimonial-header">
                        <span className="badge-outline-alt">Our Testimonials</span>
                        <h2>What's Our <span className="text-primary">Student</span> Think</h2>
                    </div>

                    <div className="testimonial-grid">
                        <div className="testimonial-card">
                            <div className="quote-icon-large">“</div>
                            <div className="testimonial-header-row">
                                <img src="https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/6800e1e989a31cc4601929c7/1745907375017_1000238106.jpg" alt="Student" className="testimonial-img" />
                                <div className="testimonial-info">
                                    <h4>Priya Sharma</h4>
                                    <small>Placed at TCS</small>
                                </div>
                            </div>
                            <div className="stars-rating">★★★★★</div>
                            <p>
                                "I have been placed in a MNC with Package of 8.5 LPA.
                                I am grateful to Rahul Sir for his guidance.
                                Linkcode not only makes you technically sound but also builds your confidence."
                            </p>
                            <div className="student-meta">
                                <strong>Software Engineer</strong>
                                <small>8.5 LPA Package</small>
                            </div>
                        </div>

                        <div className="testimonial-card featured-card">
                            <div className="quote-icon-large">“</div>
                            <div className="testimonial-header-row">
                                <img src="https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/688de4f12b8b1ac44c8a19fa/1754133060933_jayesh_img.jpg" alt="Student" className="testimonial-img" />
                                <div className="testimonial-info">
                                    <h4>Jayesh Patil</h4>
                                    <small>Placed at Infosys</small>
                                </div>
                            </div>
                            <div className="stars-rating">★★★★★</div>
                            <p>
                                "Linkcode Technologies has been instrumental in my software development training.
                                Rahul Sir is exceptional at resolving everyone's queries, providing one-on-one attention."
                            </p>
                            <div className="student-meta">
                                <strong>System Engineer</strong>
                                <small>Placed via Linkcode</small>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="quote-icon-large">“</div>
                            <div className="testimonial-header-row">
                                <img src="https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/67ff98065bc940ca68e16037/1752299931196_ashwini-patil.jpg" alt="Student" className="testimonial-img" />
                                <div className="testimonial-info">
                                    <h4>Sneha Patil</h4>
                                    <small>Placed at Cognizant</small>
                                </div>
                            </div>
                            <div className="stars-rating">★★★★★</div>
                            <p>
                                "Rahul sir is a really great teacher. I joined class to learn C, C++, Python, Java and Web Tech.
                                The way he makes programming fun to learn is just amazing."
                            </p>
                            <div className="student-meta">
                                <strong>Web Developer</strong>
                                <small>Full Stack Track</small>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
