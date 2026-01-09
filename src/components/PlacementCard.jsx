export default function PlacementCard({ name, company, packageLpa, message, imageUrl, companyLogoUrl }) {
    return (
        <div className="course-card-v2 placement-card-new">
            <div className="placement-card-header">
                <div className="student-avatar-wrapper">
                    <img src={imageUrl} alt={name} className="student-avatar" />
                    <div className="package-tag">{packageLpa} LPA</div>
                </div>
                <img src={companyLogoUrl} alt={company} className="employer-logo" />
            </div>
            <div className="placement-card-body">
                <h3>{name}</h3>
                <p className="placed-at">Placed at <strong>{company}</strong></p>
                <div className="testimonial-quote">
                    <p>"{message}"</p>
                </div>
            </div>
        </div>
    );
}
