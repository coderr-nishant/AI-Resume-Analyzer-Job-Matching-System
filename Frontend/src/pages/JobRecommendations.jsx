import { useLocation } from "react-router-dom";

function JobRecommendations() {

    const location = useLocation();
    const jobMatches = location.state?.jobMatches || [];

    return (
        <main className="analysis-page">
            <section className="analysis-container">

                <p className="tagline">AI-Powered Career Assistant</p>

                <h1>Job Recommendations & Skill Gap Analysis</h1>

                <p className="page-description">
                    Explore job roles that match your skills and identify
                    the skills you need to improve.
                </p>

                {jobMatches.length > 0 ? (
                    jobMatches.map((job, index) => (

                        <div className="analysis-card" key={index}>

                            <h2>{job.role}</h2>

                            <div className="match-score">
                                <div className="match-score-header">
                                    <h3>Match Score</h3>
                                    <span>{job.matchScore}%</span>
                                </div>

                                <div className="match-progress">
                                <div className="match-progress-fill" style={{ width: `${job.matchScore}%` }}></div> //This line adds bar to the page.
                            </div>
                        </div>

                            {/* Matching Skills */}
                            <h3>Your Matching Skills</h3>

                            <div className="skills-container">
                                {job.matchingSkills.length > 0 ? (
                                    job.matchingSkills.map((skill, skillIndex) => (
                                        <span className="skill-badge matching-skill" key={skillIndex}>
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <p>No matching skills found.</p>
                                )}
                            </div>

                            {/* Missing Skills */}
                            <h3>Skills to Improve</h3>

                            <div className="skills-container">
                                {job.missingSkills.length > 0 ? (
                                    job.missingSkills.map((skill, skillIndex) => (
                                        <span className="skill-badge missing-skill" key={skillIndex}>
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <p>You have all the required skills!</p>
                                )}
                            </div>

                        </div>

                    ))
                ) : (
                    <p>No job recommendations available.</p>
                )}

            </section>
        </main>
    );
}

export default JobRecommendations;