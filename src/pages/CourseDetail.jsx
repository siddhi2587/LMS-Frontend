import { Link, useParams } from "react-router-dom";
import { courses } from "../data/courses";

export default function CourseDetail() {
    const { id } = useParams();
    const course = courses.find(c => c.id === id);

    if (!course) return (
        <div className="container text-center" style={{ padding: '100px 0' }}>
            <h2>Course Not Found</h2>
            <Link to="/courses" className="btn-primary">Back to Courses</Link>
        </div>
    );

    return (
        <div className="course-detail-page">
            <header className="detail-hero">
                <div className="container">
                    <span className="detail-icon">{course.icon}</span>
                    <h1>{course.title}</h1>
                    <p>{course.desc}</p>
                </div>
            </header>

            <div className="container detail-content">
                <div className="detail-grid-main">
                    <div className="detail-info-side">
                        <div className="info-card-wrap">
                            <div className="info-item">
                                <span className="info-label">Duration</span>
                                <span className="info-value">{course.duration}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Learners</span>
                                <span className="info-value">{course.students} Joined</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Difficulty</span>
                                <span className="info-value">Beginner to Pro</span>
                            </div>
                        </div>

                        <div className="action-box">
                            <Link to="/contact" className="btn-enroll-detail">ENROLL NOW</Link>
                            <p className="guarantee-text">🛡️ 100% Placement Support</p>
                        </div>
                    </div>

                    <div className="detail-main-info">
                        <section className="detail-section">
                            <h3>Course Overview</h3>
                            <p>This comprehensive program is designed to take you from the basics to advanced industry standards. You'll work on live projects, gain hands-on experience, and get mentored by experts who have 10+ years of corporate experience.</p>
                        </section>

                        <section className="detail-section">
                            <h3>What you will learn</h3>
                            <div className="learn-grid">
                                <div className="learn-item">✓ Core Fundamentals</div>
                                <div className="learn-item">✓ Advanced Concepts</div>
                                <div className="learn-item">✓ Industry Best Practices</div>
                                <div className="learn-item">✓ Project Deployment</div>
                                <div className="learn-item">✓ Mock Interviews</div>
                                <div className="learn-item">✓ Resume Optimization</div>
                            </div>
                        </section>

                        <section className="detail-section">
                            <h3>Certification</h3>
                            <p>Upon successful completion of the course and projects, you will receive a professional certificate from Linkcode Technologies, recognized by top MNCs and startups.</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
