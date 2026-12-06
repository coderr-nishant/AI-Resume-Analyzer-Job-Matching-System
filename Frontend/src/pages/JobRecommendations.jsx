import { useLocation } from "react-router-dom";

function JobRecommendations() {

    const location = useLocation();

    const analysis = location.state?.analysis;
    const jobRole = location.state?.jobRole;
    const company = location.state?.company;
    const searchDetails = location.state?.searchDetails;

    return (
        <main className="analysis-page">
            <section className="analysis-container">

                <p className="tagline">AI-Powered Career Assistant</p>

                <h1>Job Recommendations & Skill Gap Analysis</h1>

                <p className="page-description">
                    Explore job roles that match your skills and identify
                    the skills you need to improve.
                </p>

                <div className="analysis-card">

                    <h2>Your Job Search Details</h2>

                    <h3>Selected Job Role</h3>
                    <p>{jobRole}</p>

                    <h3>Selected Company</h3>
                    <p>{company || "No specific company selected"}</p>

                    <h3>Your Resume Skills</h3>

                    <div className="skills-container">
                        {analysis?.skills?.map((skill, index) => (
                            <span className="skill-badge" key={index}>
                                {skill}
                            </span>
                        ))}
                    </div>

                    <p>
                        {searchDetails?.message ||
                            "Job search information received."}
                    </p>

                </div>
            </section>
        </main>
    );
}

export default JobRecommendations;