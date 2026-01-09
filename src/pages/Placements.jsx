import { Link } from "react-router-dom";
import PlacementCard from "../components/PlacementCard";

const students = [
    {
        name: "Priya Sharma",
        company: "TCS",
        packageLpa: 4.5,
        message: "The mock interviews and technical training at LinkCode gave me the confidence to crack the TCS interview.",
        imageUrl: "https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/6800e1e989a31cc4601929c7/1745907375017_1000238106.jpg",
        companyLogoUrl: "https://discover.give.do/static/img/logos/19WJ/9aad65c4-4ada-437d-a056-cd099c1e88ef.png"
    },
    {
        name: "Jayesh Patil",
        company: "Infosys",
        packageLpa: 4.2,
        message: "Working on live projects helped me understand industry standards better. Highly recommended for freshers.",
        imageUrl: "https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/688de4f12b8b1ac44c8a19fa/1754133060933_jayesh_img.jpg",
        companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg"
    },
    {
        name: "Sneha Patil",
        company: "Cognizant",
        packageLpa: 5.0,
        message: "LinkCode's placement support is exceptional. They stayed with me until I got my dream offer.",
        imageUrl: "https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/67ff98065bc940ca68e16037/1752299931196_ashwini-patil.jpg",
        companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/43/Cognizant_logo_2022.svg"
    },
    {
        name: "Amit Deshmukh",
        company: "Wipro",
        packageLpa: 4.0,
        message: "The practical assignments and mentorship were key to my success at Wipro.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
        companyLogoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS63iW-drx9mgYHjGG6LpPRka6417HbE2sFVg&s"
    },
    {
        name: "Lokesh Patil",
        company: "Wipro",
        packageLpa: 4.0,
        message: "The practical assignments and mentorship were key to my success at Wipro.",
        imageUrl: "https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/67ff9863a44538f84c5bd00d/1745904437083_lokesh_img2.jpg",
        companyLogoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS63iW-drx9mgYHjGG6LpPRka6417HbE2sFVg&s"
    },
    {
        name: "Aniruddha Landage",
        company: "Wipro",
        packageLpa: 4.0,
        message: "The practical assignments and mentorship were key to my success at Wipro.",
        imageUrl: "https://linkcode-lms.s3.ap-south-1.amazonaws.com/hirefromus/photos/687f644c3cc294e1d51f2aab/1754133120431_WhatsApp%20Image%202025-07-22%20at%203.55.56%20PM.jpeg",
        companyLogoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS63iW-drx9mgYHjGG6LpPRka6417HbE2sFVg&s"
    }
];

const stats = [
    { label: "Students Placed", value: "1500+" },
    { label: "Hiring Partners", value: "250+" },
    { label: "Highest Package", value: "18 LPA" },
    { label: "Average Package", value: "4.5 LPA" }
];

const partnerLogos = [
    { name: "Microsoft", url: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
    { name: "LinkedIn", url: "https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg" },
    { name: "Infosys", url: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" },
    { name: "Accenture", url: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg" },
    { name: "Barclays", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Barclays-Logo.svg/1200px-Barclays-Logo.svg.png?20250903194909https://www.openbanking.org.uk/wp-content/uploads/2021/04/Barclays-Bank-logo-1024x1024.pnghttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnYM0xJ6H-m_uQKazyOrYiQQE8r6rDc7gRWA&s" },
    { name: "Brillio", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Brillio_Logo.svg/1200px-Brillio_Logo.svg.png" },
    { name: "Publicis Sapient", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMHldwAaEN9Z90Dw0HxHQ6uDaUK_Y3Stozmw&s" },
    { name: "BNY Mellon", url: "https://thedigitalbanker.com/wp-content/uploads/2024/06/BNY.png" },
    { name: "Bajaj", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIhyohtePM4orAyIqIQqpimbCRdS1J8g5XZQ&s" },
    { name: "Cognizant", url: "https://upload.wikimedia.org/wikipedia/commons/4/43/Cognizant_logo_2022.svg" },
    { name: "SAP", url: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg" },
    { name: "Avaya", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDsj7ZRdjGaO15U22Rg0lawtmFGB3C0ekwYA&s" }
];

export default function Placements() {
    return (
        <div className="placements-page">
            <header className="placements-hero">
                <div className="container">
                    <h1>Bridging Your Path to IT Success</h1>
                    <p>More than just training—we ensure our students land high-paying roles in top Indian and International MNCs.</p>
                </div>
            </header>

            {/* PLACEMENT STATS */}
            <section className="placement-stats-bar">
                <div className="container grid">
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-box">
                            <h2>{stat.value}</h2>
                            <p>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="success-stories container">
                <div className="section-intro">
                    <h2 className="section-title">Success Stories That Inspire</h2>
                    <p>Hear from our students who successfully transitioned from classrooms to corporate offices.</p>
                </div>
                <div className="placement-grid">
                    {students.map((s) => (
                        <PlacementCard key={s.name} {...s} />
                    ))}
                </div>
            </section>

            <section className="partners container">
                <div className="section-intro text-center">
                    <h2 className="section-title">Our Prestigious Hiring Partners</h2>
                    <p>Students from Linkcode are working in these leading organizations</p>
                </div>
                <div className="partners-grid-new">
                    {partnerLogos.map((partner, i) => (
                        <div key={i} className="partner-logo-card">
                            <img
                                src={partner.url}
                                alt={partner.name}
                                className="partner-img-brand"
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/150x50?text=" + partner.name;
                                }}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="placement-cta">
                <div className="container">
                    <div className="cta-split">
                        <div className="cta-content">
                            <h2>Thinking About Your Future?</h2>
                            <p>Get the same world-class training and dedicated placement support that helped thousands of others.</p>
                            <Link to="/courses" className="btn-primary-large">Explore Courses</Link>
                        </div>
                        <div className="cta-extra">
                            <div className="cta-card">
                                <h3>Are you a Recruiter?</h3>
                                <p>Hire pre-trained, high-quality talent for your organization.</p>
                                <Link to="/contact" className="btn-outline-white">Hire From Us</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
