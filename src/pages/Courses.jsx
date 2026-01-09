import { useState } from "react";
import { Link } from "react-router-dom";
import { courses } from "../data/courses";

export default function Courses() {
    const [filter, setFilter] = useState("All");
    const categories = ["All", ...new Set(courses.map(c => c.category))];

    const filteredCourses = filter === "All"
        ? courses
        : courses.filter(c => c.category === filter);

    return (
        <div className="courses-page">
            <header className="courses-hero">
                <div className="container">
                    <h1>Explore Our Professional Programs</h1>
                    <p>Unlock your potential with Pune's #1 industry-leading technical courses.</p>
                </div>
            </header>

            <div className="courses-main container">
                <div className="courses-filter">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="courses-grid">
                    {filteredCourses.map((c) => (
                        <div key={c.id} className="course-card-v2">
                            <div className="course-card-header">
                                <span className="course-icon">{c.icon}</span>
                                <div className="course-badges">
                                    {c.tags.map(tag => (
                                        <span key={tag} className="course-badge-pill">{tag}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="course-card-body">
                                <h3>{c.title}</h3>
                                <p>{c.desc}</p>
                                <div className="course-meta">
                                    <span>⏳ {c.duration}</span>
                                    <span>👥 {c.students} Students</span>
                                </div>
                            </div>
                            <div className="course-card-footer">
                                <Link to={`/courses/${c.id}`} className="btn-explore">
                                    View Syllabus →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* QUICK CONTACT SECTION */}
            <section className="courses-help container">
                <div className="help-box">
                    <h2>Not sure which course to choose?</h2>
                    <p>Talk to our expert career counselors for free guidance.</p>
                    <Link to="/contact" className="btn-primary">Book Free Counseling</Link>
                </div>
            </section>
        </div>
    );
}
