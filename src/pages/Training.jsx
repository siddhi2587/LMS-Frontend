import { useState } from "react";
import { Link } from "react-router-dom";

export default function Training() {
    const [activeTab, setActiveTab] = useState("Python");
    const [activeView, setActiveView] = useState("roadmap"); // 'roadmap' or 'steps'

    const categories = [
        "Python", "MERN/MEAN", "Java", "Data-Science", "Mobile", "Data-Analytics", "DevOps"
    ];

    const trainingSteps = [
        { title: "Software Engineering Fundamentals", desc: "Understanding SDLC, Agile methodologies, and design patterns." },
        { title: "Advanced Frontend Mastery", desc: "Modern CSS, responsive design, and state management in React/Angular." },
        { title: "Backend & Database Architecture", desc: "Designing scalable APIs and optimized database schemas." },
        { title: "Deployment & DevOps", desc: "CI/CD pipelines, cloud infrastructure (AWS/Azure), and containerization." },
        { title: "Project-Centric Learning", desc: "Building capstone projects that solve real-world industry problems." }
    ];

    const roadmaps = {
        "Python": {
            title: "Python Full-Stack Development",
            subtitle: "Complete roadmap from basics to advanced Python Full-Stack Development",
            steps: [
                { id: "01", name: "Python", icon: "🐍" },
                { id: "02", name: "MongoDB", icon: "🍃" },
                { id: "03", name: "Django", icon: "🎸" },
                { id: "04", name: "Git & GitHub", icon: "🐙" },
                { id: "05", name: "AWS", icon: "☁️" }
            ]
        },
        "MERN/MEAN": {
            title: "MERN/MEAN Stack Development",
            subtitle: "Master Frontend and Backend with JavaScript Frameworks (MongoDB, Express, React/Angular, Node)",
            steps: [
                { id: "01", name: "JavaScript", icon: "JS" },
                { id: "02", name: "React/Angular", icon: "⚛️" },
                { id: "03", name: "Node.js", icon: "🟢" },
                { id: "04", name: "MongoDB", icon: "🍃" },
                { id: "05", name: "Deploy", icon: "🚀" }
            ]
        },
        "Java": {
            title: "Java Full-Stack / Enterprise Edition",
            subtitle: "Build enterprise-grade applications with Java and Spring Framework",
            steps: [
                { id: "01", name: "Core Java", icon: "☕" },
                { id: "02", name: "Spring Boot", icon: "🍃" },
                { id: "03", name: "Microservices", icon: "🧱" },
                { id: "04", name: "MySQL", icon: "🐬" },
                { id: "05", name: "Cloud", icon: "☁️" }
            ]
        },
        "Data-Science": {
            title: "Data Science & AI",
            subtitle: "Analyzing data and building intelligent models with Python",
            steps: [
                { id: "01", name: "Statistics", icon: "📊" },
                { id: "02", name: "Python/NumPy", icon: "🐍" },
                { id: "03", name: "ML Models", icon: "🧠" },
                { id: "04", name: "Deep Learning", icon: "🕸️" },
                { id: "05", name: "Tableau", icon: "📈" }
            ]
        },
        "Mobile": {
            title: "Mobile App Development",
            subtitle: "Build cross-platform apps with React Native or Flutter",
            steps: [
                { id: "01", name: "Dart/JS", icon: "🎯" },
                { id: "02", name: "UI Design", icon: "🎨" },
                { id: "03", name: "State Mgmt", icon: "📦" },
                { id: "04", name: "Native APIs", icon: "📱" },
                { id: "05", name: "App Store", icon: "🍎" }
            ]
        },
        "Data-Analytics": {
            title: "Data Analytics Program",
            subtitle: "Turn raw data into actionable business insights",
            steps: [
                { id: "01", name: "Excel/SQL", icon: "💾" },
                { id: "02", name: "Python Data", icon: "🐍" },
                { id: "03", name: "Power BI", icon: "📊" },
                { id: "04", name: "Data Cleaning", icon: "🧹" },
                { id: "05", name: "Reporting", icon: "📝" }
            ]
        },
        "DevOps": {
            title: "Cloud & DevOps Engineering",
            subtitle: "Master infrastructure automation and CI/CD pipelines",
            steps: [
                { id: "01", name: "Linux/Bash", icon: "🐧" },
                { id: "02", name: "Docker", icon: "🐋" },
                { id: "03", name: "Kubernetes", icon: "☸️" },
                { id: "04", name: "Jenkins/GHA", icon: "🏗️" },
                { id: "05", name: "Terraform", icon: "🏗️" }
            ]
        }
    };

    const highlights = [
        "100% Practical Training with Industry Experts",
        "Lifetime Access to LMS & Recorded Sessions",
        "Mock Interviews & Resume Building Workshops",
        "Live International Client Projects during Internship",
        "Assisted Placement in top MNCs & Product Startups",
        "Dedicated Mentorship for every student"
    ];

    const currentRoadmap = roadmaps[activeTab] || roadmaps["Python"];

    return (
        <div className="training-page">
            <header className="program-header">
                <div className="container">
                    <h1>Linkcode Software Developer's Program</h1>
                    <p className="program-subtitle">Comprehensive training program designed to transform you into a professional software developer</p>
                </div>
            </header>

            <section className="program-controls-section">
                <div className="container">
                    <div className="program-toggle">
                        <button
                            className={`toggle-btn ${activeView === 'roadmap' ? 'active' : ''}`}
                            onClick={() => setActiveView('roadmap')}
                        >
                            Roadmap
                        </button>
                        <button
                            className={`toggle-btn ${activeView === 'steps' ? 'active' : ''}`}
                            onClick={() => setActiveView('steps')}
                        >
                            Training Steps
                        </button>
                    </div>

                    {activeView === 'roadmap' && (
                        <div className="category-tabs">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`tab-pill ${activeTab === cat ? 'active' : ''}`}
                                    onClick={() => setActiveTab(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="roadmap-display">
                <div className="container">
                    {activeView === 'roadmap' ? (
                        <div className="roadmap-content text-center">
                            <h2>{currentRoadmap.title}</h2>
                            <p>{currentRoadmap.subtitle}</p>

                            <div className="roadmap-visual-card">
                                <div className="roadmap-path">
                                    {currentRoadmap.steps.map((step, index) => (
                                        <div key={step.id} className="row-item">
                                            <div className="step-point">
                                                <span className="step-number">{step.id}</span>
                                                <div className="step-inner-icon">
                                                    {/* Use specific icons or emojis as placeholders */}
                                                    <span className="emoji-large">{step.icon}</span>
                                                </div>
                                                <p className="step-name">{step.name}</p>
                                            </div>
                                            {index < currentRoadmap.steps.length - 1 && <div className="step-connector"></div>}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="program-highlights-inline">
                                <h3>Program Highlights</h3>
                                <div className="highlights-grid">
                                    {highlights.map((point, i) => (
                                        <div key={i} className="highlight-point">
                                            <span className="bullet">✦</span> {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="steps-content">
                            <h2 className="text-center">Our Core Training Pillars</h2>
                            <div className="steps-vertical-list">
                                {trainingSteps.map((step, i) => (
                                    <div key={i} className="step-item-detailed">
                                        <div className="step-count">{i + 1}</div>
                                        <div className="step-text-wrap">
                                            <h4>{step.title}</h4>
                                            <p>{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* ADDITIONAL TRADITIONAL CONTENT */}
            <section className="extra-features container">
                <div className="features-split">
                    <div className="features-list">
                        <div className="feature-pill-v2">
                            <span className="check-icon">✔</span>
                            <div className="feature-text">
                                <h4>Mock Interviews</h4>
                                <p>Regular mock interviews with technical and HR experts to build confidence and polish communication.</p>
                            </div>
                        </div>
                        <div className="feature-pill-v2">
                            <span className="check-icon">✔</span>
                            <div className="feature-text">
                                <h4>Live Projects</h4>
                                <p>Work on real-world projects to gain practical industry experience and build a strong portfolio.</p>
                            </div>
                        </div>
                        <div className="feature-pill-v2">
                            <span className="check-icon">✔</span>
                            <div className="feature-text">
                                <h4>Placement Training</h4>
                                <p>Dedicated sessions for resume building, LinkedIn optimization, and soft skills development.</p>
                            </div>
                        </div>
                    </div>
                    <div className="features-image-wrapper">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Training Session"
                            className="features-img"
                        />
                    </div>
                </div>
            </section>
            {/* WHO IS THIS FOR? */}
            <section className="target-audience container">
                <h2 className="text-center">Who is this program for?</h2>
                <div className="audience-grid">
                    <div className="audience-card">
                        <span className="audience-icon">🎓</span>
                        <h4>Fresh Graduates</h4>
                        <p>Final year students or recent graduates looking to launch their IT career with solid technical skills.</p>
                    </div>
                    <div className="audience-card">
                        <span className="audience-icon">🔄</span>
                        <h4>Career Switchers</h4>
                        <p>Professionals from non-IT backgrounds wanting to transition into high-paying software roles.</p>
                    </div>
                    <div className="audience-card">
                        <span className="audience-icon">🚀</span>
                        <h4>Skill Upgraders</h4>
                        <p>Early-career developers looking to master modern full-stack technologies and industry best practices.</p>
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="training-cta">
                <div className="container">
                    <h2>Ready to Build Your Career?</h2>
                    <p>Join Pune's most practical IT training program and get guaranteed placement assistance.</p>
                    <Link to="/contact" className="btn-cta-large">Enroll Now</Link>
                </div>
            </section>
        </div>
    );
}
