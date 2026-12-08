import { useLocation } from "react-router-dom";

function JobRecommendations() {

    const location = useLocation();

    const analysis = location.state?.analysis;
    const jobRole = location.state?.jobRole;
    const company = location.state?.company;
    const searchDetails = location.state?.searchDetails;
    const companyMatches = searchDetails?.companyMatches || [];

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

                    <h2>Company Matching Results</h2>

                    {companyMatches.length > 0 ? (
                        companyMatches.map((match, index) => (
                            <div className="analysis-card" key={index}>
                                <h3>{match.company}</h3>
                                
                                <p><strong>Role:</strong> {match.role}</p>
                                
                                <h3>Match Score: {match.matchScore}%</h3>
                                
                                <h4>Matching Skills</h4>

                                <div className="skills-container">
                                    {match.matchingSkills.map((skill, i) => (
                                        <span className="skill-badge" key={i}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <h4>Missing Skills</h4>

                                <div className="skills-container">
                                    {match.missingSkills.map((skill, i) => (
                                        <span className="skill-badge" key={i}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                            </div>
                        ))
                    ) : (
                        <p>No company matching results available.</p>
                    )}

                </div>
            </section>
        </main>
    );
}

export default JobRecommendations;