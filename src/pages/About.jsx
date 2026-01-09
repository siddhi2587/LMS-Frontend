import { Link } from "react-router-dom";

export default function About() {
    const whyChoose = [
        { icon: "👨‍🏫", title: "Experienced and Certified Trainers" },
        { icon: "💼", title: "Internship Opportunities with real clients" },
        { icon: "🤝", title: "Support and Career guidance" },
        { icon: "🖥️", title: "Hands-on projects from Day one" },
        { icon: "📝", title: "Internship on Live Projects" },
        { icon: "🚀", title: "Build Your Own Projects" },
        { icon: "💡", title: "Soft Skill Training" },
        { icon: "🏢", title: "Get Placed in Top MNCs" }
    ];

    const team = [
        {
            name: "Rahul Ahire",
            role: "Founder & CEO",
            desc: "Rahul Ahire is a Microsoft and SUN certified IT trainer with 15+ years of experience in corporate training and mentoring.",
            img: "https://www.linkcode.in/assets/img/instructor/2.jpg"
        },
        {
            name: "Pritam Kamble",
            role: "Director",
            desc: "Pritam Kamble is a Director at Linkcode Technologies, with technical expertise in Angular, Node.js, and project management.",
            img: "https://www.linkcode.in/assets/img/instructor/1.jpg"
        },
        {
            name: "Technical Trainers",
            role: "Our Trainers",
            desc: "The technical trainers at Linkcode with 3 - 10+ years of experience, specializing in Full Stack Development, Data Analytics, AI, and more.",
            img: "https://www.linkcode.in/assets/img/instructor/3.1.jpg"
        }
    ];

    return (
        <div className="about-page">
            {/* HERO */}
            <header className="about-hero">
                <div className="container">
                    <h1>About Us</h1>
                    <p>Learn about our mission to empower students with industry-ready skills and transform careers through quality IT education.</p>
                </div>
            </header>

            {/* OUR STORY */}
            <section className="story-section">
                <div className="container story-inner">
                    <div className="story-content">
                        <span className="badge-outline">Our Story</span>
                        <h2>IT Training Institute In <br /><span className="text-primary">Pune LinkCode Technology</span></h2>
                        <p>Linkcode Technologies is Pune's No. 1 IT training and placement institute, committed to shaping careers and bridging the gap between talent and opportunity. With a mission to empower students with in-demand technical skills, we offer comprehensive training programs tailored to the ever-evolving IT industry.</p>
                        <Link to="/courses" className="btn-primary-about">EXPLORE COURSES</Link>
                    </div>
                    <div className="story-stats">
                        <div className="mini-stat-card green-bg">
                            <span className="stat-icon-plain">✅</span>
                            <strong>15+</strong>
                            <small>Years</small>
                        </div>
                        <div className="mini-stat-card blue-bg">
                            <span className="stat-icon-plain">👥</span>
                            <strong>20K+</strong>
                            <small>Students Trained</small>
                        </div>
                        <div className="mini-stat-card purple-bg">
                            <span className="stat-icon-plain">🏆</span>
                            <strong>60LPA+</strong>
                            <small>Highest Package</small>
                        </div>
                        <div className="mini-stat-card teal-bg">
                            <span className="stat-icon-plain">🏢</span>
                            <strong>5K+</strong>
                            <small>Students Placed</small>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="why-choose-section">
                <div className="container text-center">
                    <h2 className="section-title">Why To Choose <span className="text-primary">Linkcode IT Training Institute</span> in Pune, India</h2>
                    <div className="why-grid">
                        {whyChoose.map((item, i) => (
                            <div key={i} className="why-card">
                                <div className="why-icon">{item.icon}</div>
                                <p>{item.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OFF CAMPUS PLACEMENT */}
            <section className="off-campus-section">
                <div className="container off-campus-inner">
                    <div className="off-campus-content">
                        <h2>Preparing Students For <span className="text-green">Off-Campus Placement</span></h2>
                        <p>Breaking into the IT industry is becoming increasingly competitive. Simply holding a degree is no longer enough—practical skills, industry knowledge, and hands-on experience are essential to securing a job in top companies. The more you learn and practice, the better your chances of success.</p>
                        <p>At Linkcode, we bridge the gap between academics and industry expectations by providing comprehensive placement training. Our expert mentors guide students through technical training, coding assessments, mock interviews, and resume building, ensuring they are fully prepared for off-campus opportunities.</p>
                    </div>
                    <div className="off-campus-image">
                        <img src="https://ehuwt7zd2je.exactdn.com/wp-content/uploads/2024/02/campus-interview-tips.jpg" alt="Students" />
                    </div>
                </div>
            </section>

            {/* ACHIEVEMENTS BANNER */}
            <section className="achievements-banner-section">
                <div className="container">
                    <div className="achievements-banner">
                        <div className="banner-content">
                            <h2>Our <span className="text-bright">Achievements</span></h2>
                            <p>At Linkcode, we are committed to shaping the future of aspiring IT professionals. Our comprehensive training programs, expert mentorship, and 100% placement support have helped thousands of students build successful careers in the IT industry.</p>
                        </div>
                        <div className="banner-stats">
                            <div className="banner-stat-item">
                                <h3>20K+</h3>
                                <p>Students Trained</p>
                            </div>
                            <div className="banner-stat-item border-left">
                                <h3>60LPA+</h3>
                                <p>Highest Package Received</p>
                            </div>
                            <div className="banner-stat-item border-left">
                                <h3>5K+</h3>
                                <p>Students Placed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TEAM MEMBERS */}
            <section className="team-section">
                <div className="container">
                    <span className="badge-outline">Our Qualified People Matter</span>
                    <h2 className="section-title-left">Our <span className="text-primary">Team</span> Members</h2>
                    <div className="team-grid">
                        {team.map((member, i) => (
                            <div key={i} className="team-card">
                                <div className="team-img-wrapper">
                                    <img src={member.img} alt={member.name} className="team-img" />
                                </div>
                                <h3>{member.name}</h3>
                                <p className="role">{member.role}</p>
                                <p className="team-desc">{member.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
