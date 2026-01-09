import { useState } from "react";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

    const contactInfo = [
        { icon: "📞", title: "Call Us", detail: "+91 9604430489", sub: "Mon-Sat, 10am - 7pm", link: "tel:+919604430489" },
        { icon: "📧", title: "Email Us", detail: "contact@linkcode.in", sub: "Online support 24/7", link: "mailto:contact@linkcode.in" },
        { icon: "📍", title: "Visit Us", detail: "JM Road, Shivajinagar", sub: "Pune, Maharashtra 411005", link: "https://www.google.com/maps/search/?api=1&query=Linkcode+Technologies+Pune+Shivajinagar" }
    ];

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        alert(`Thanks ${form.name}! We'll get back to you soon.`);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    }

    return (
        <div className="contact-page-v2">
            {/* HERO */}
            <header className="contact-hero-v2">
                <div className="container">
                    <h1>Let's Start A <span className="text-bright">Conversation</span></h1>
                    <p>Have questions? Our team is here to help you navigate your IT career path.</p>
                </div>
            </header>

            {/* MAIN SECTION WITH SIDEBAR */}
            <section className="contact-main-compact">
                <div className="container contact-grid-main">

                    {/* LEFT SIDE: FORM */}
                    <div className="contact-form-column">
                        <div className="contact-card-box">
                            <div className="form-header-compact">
                                <h2>Send Us A <span className="text-primary">Message</span></h2>
                                <p>Fill out the form below and we'll reply within 24 hours.</p>
                            </div>
                            <form className="modern-contact-form" onSubmit={handleSubmit}>
                                <div className="form-row-v2">
                                    <div className="form-group-v2">
                                        <label>Full Name</label>
                                        <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group-v2">
                                        <label>Email Address</label>
                                        <input type="email" name="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="form-row-v2">
                                    <div className="form-group-v2">
                                        <label>Phone Number</label>
                                        <input type="text" name="phone" placeholder="+91 00000 00000" value={form.phone} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group-v2">
                                        <label>Subject</label>
                                        <select name="subject" value={form.subject} onChange={handleChange} required>
                                            <option value="">Select a subject</option>
                                            <option value="Admission">Admission Inquiry</option>
                                            <option value="Placement">Placement Support</option>
                                            <option value="Corporate">Corporate Training</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group-v2">
                                    <label>Your Message</label>
                                    <textarea name="message" rows="5" placeholder="How can we help you?" value={form.message} onChange={handleChange} required></textarea>
                                </div>
                                <button type="submit" className="btn-submit-v2">SEND MESSAGE →</button>
                            </form>
                        </div>
                    </div>

                    {/* RIGHT SIDE: INFO & MAP */}
                    <aside className="contact-sidebar">
                        <div className="sidebar-info-stack">
                            {contactInfo.map((info, i) => (
                                <a href={info.link} key={i} className="compact-info-tile">
                                    <span className="tile-icon">{info.icon}</span>
                                    <div className="tile-text">
                                        <h4>{info.title}</h4>
                                        <p>{info.detail}</p>
                                    </div>
                                </a>
                            ))}
                        </div>

                        <div className="sidebar-map-box">
                            <div className="map-iframe-small">
                                <iframe
                                    src="https://maps.google.com/maps?q=Linkcode%20Technologies%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="400"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="Office Location"
                                ></iframe>
                            </div>
                            <div className="map-caption-compact">
                                <strong>Pune Office</strong>
                                <address>Office No.12, JM Road, Shivajinagar, Pune 411005</address>
                            </div>
                        </div>
                    </aside>

                </div>
            </section>
        </div>
    );
}
