import { useLocation } from "react-router-dom";

function JobRecommendations() {

    const location = useLocation();

    const analysis = location.state?.analysis;
    const jobRole = location.state?.jobRole;
    const company = location.state?.company;
    const matchingResult = location.state?.matchingResult;

    return (
        <main className="analysis-page">

            <section className="analysis-container">

                <p className="tagline">AI-Powered Career Assistant</p>

                <h1>Company Matching & Skill Gap Analysis</h1>

                <p className="page-description">
                    Understand how your resume skills align with the
                    selected company's job requirements.
                </p>

                <div className="analysis-card">

                    <h2>Your Job Search Details</h2>

                    <h3>Selected Job Role</h3>
                    <p>{jobRole || "Not specified"}</p>

                    <h3>Selected Company</h3>
                    <p>{company || "Not specified"}</p>

                    <h3>Your Resume Skills</h3>

                    <div className="skills-container">
                        {analysis?.skills?.length > 0 ? (
                            analysis.skills.map((skill, index) => (
                                <span className="skill-badge" key={index}>
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <p>No resume skills available.</p>
                        )}
                    </div>

                    <h2>Company Matching Results</h2>

                    {!matchingResult ? (

                        <p>
                            No matching information received.
                            Please try uploading your resume again.
                        </p>

                    ) : matchingResult.status === "available" ? (

                        <div>

                            <h3>
                                Match Score: {matchingResult.matchScore}%
                            </h3>

                            <p>
                                This percentage represents skill coverage
                                against the available company-role requirements.
                                It is not a hiring probability.
                            </p>

                            <h3>Matching Skills</h3>

                            <div className="skills-container">
                                {matchingResult.matchingSkills.length > 0 ? (
                                    matchingResult.matchingSkills.map((skill, index) => (
                                        <span className="skill-badge" key={index}>
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <p>No matching skills found.</p>
                                )}
                            </div>

                            <h3>Missing Skills</h3>

                            <div className="skills-container">
                                {matchingResult.missingSkills.length > 0 ? (
                                    matchingResult.missingSkills.map((skill, index) => (
                                        <span className="skill-badge" key={index}>
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <p>No missing skills found.</p>
                                )}
                            </div>

                            <h3>Supporting Evidence</h3>

                            {matchingResult.evidence?.length > 0 ? (
                                matchingResult.evidence.map((source, index) => (
                                    <div key={index}>
                                        <p>
                                            <strong>Job Title:</strong> {source.jobTitle}
                                        </p>

                                        <p>
                                            <strong>Source Type:</strong> {source.sourceType}
                                        </p>

                                        <p>
                                            <strong>Retrieved At:</strong> {source.retrievedAt}
                                        </p>

                                        <a
                                            href={source.sourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View Source
                                        </a>
                                    </div>
                                ))
                            ) : (
                                <p>No supporting evidence details available.</p>
                            )}

                        </div>

                    ) : (

                        <div>
                            <h3>Requirements Currently Unavailable</h3>

                            <p>
                                {matchingResult.message ||
                                    "Verified requirements are not available for this company and job role."}
                            </p>

                            <p>
                                We cannot calculate a reliable match score
                                until supporting company-role requirements
                                are available.
                            </p>
                        </div>

                    )}

                </div>

            </section>

        </main>
    );
}

export default JobRecommendations;