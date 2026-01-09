import { Link } from "react-router-dom";

export default function SiteMap() {
    const pages = [
        {
            name: "Home",
            role: "Main Landing Page",
            desc: "The gateway to our services, featuring hero sections, stats, and course highlights.",
            path: "/",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "About Us",
            role: "Company Information",
            desc: "Learn about our history, mission, and the team behind Linkcode Technologies.",
            path: "/about",
            img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Courses",
            role: "Our Offerings",
            desc: "Explore our wide range of technical courses designed for industry needs.",
            path: "/courses",
            img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Training Programs",
            role: "Skill Development",
            desc: "Detailed roadmaps and steps for our specialized software developer programs.",
            path: "/training",
            img: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Placements",
            role: "Career Success",
            desc: "See our placement records and success stories of our students.",
            path: "/placements",
            img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Contact Us",
            role: "Get in Touch",
            desc: "Reach out to us for inquiries, support, or to visit our campus.",
            path: "/contact",
            img: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Login",
            role: "User Access",
            desc: "Access your student portal or administrative dashboard.",
            path: "/login",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Signup",
            role: "Join Us",
            desc: "Create a new account to start your journey with Linkcode.",
            path: "/signup",
            img: "https://images.unsplash.com/photo-1555421689-3f034debb7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    ];

    return (
        <div className="sitemap-page">
            <section className="about-hero" style={{ minHeight: '300px', display: 'flex', alignItems: 'center' }}>
                <div className="container">
                    <h1>Site Pages</h1>
                    <p>Overview of all pages available in the Linkcode application.</p>
                </div>
            </section>

            <section className="team-section">
                <div className="container">
                    <span className="badge-outline">Explore Website</span>
                    <h2 className="section-title-left">Application <span className="text-primary">Pages</span> Gallery</h2>
                    <div className="team-grid">
                        {pages.map((item, i) => (
                            <Link to={item.path} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="team-card page-card-hover">
                                    <div className="team-img-wrapper">
                                        <img src={item.img} alt={item.name} className="team-img" />
                                    </div>
                                    <h3>{item.name}</h3>
                                    <p className="role">{item.role}</p>
                                    <p className="team-desc">{item.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
