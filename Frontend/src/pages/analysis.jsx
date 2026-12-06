
import { useLocation, useNavigate } from "react-router-dom";

function Resumeanalysis() {
  const location = useLocation();

  const navigate = useNavigate();

  const analysis = location.state?.analysis;

  const jobMatches = location.state?.jobMatches || [];

  if (!analysis) {
    return (
      <main className="analysis-page">
        <section className="analysis-container">
          <h1>No analysis available</h1>
          <p>Please upload and analyze a resume first.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="analysis-page">

      <section className="analysis-container">

        <p className="tagline">
          AI-Powered Career Assistant
        </p>

        <h1>Resume Analysis</h1>

        
        {/* Skills */}
        <div className="analysis-card">
          <h2>Skills</h2>

          <div className="skills-container">
            {analysis.skills.length > 0 ? (
              analysis.skills.map((skill, index) => (
                <span className="skill-badge" key={index}>
                  {skill}
                </span>
              ))
            ) : (
              <p>No skills found.</p>
            )}
          </div>
        </div>

        {/* Education */}
        <div className="analysis-card">
          <h2>Education</h2>

          {analysis.education.length > 0 ? (
            analysis.education.map((education, index) => (
              <div className="education-detail" key={index}>

                <h3>{education.degree}</h3>

                {education.field && (
                  <p>{education.field}</p>
                )}

                {education.year && (
                  <p>{education.year}</p>
                )}

              </div>
            ))
          ) : (
            <p>No education information found.</p>
          )}
        </div>

        {/* Experience */}
        <div className="analysis-card">
          <h2>Experience</h2>

          {analysis.experience.length > 0 ? (
            analysis.experience.map((experience, index) => (
              <div className="experience-detail" key={index}>

                <h3>{experience.role}</h3>

                {experience.organization && (
                  <p className="experience-organization">
                    {experience.organization}
                  </p>
                )}

                {Array.isArray(experience.responsibilities) &&
                  experience.responsibilities.length > 0 && (
                    <ul>
                      {experience.responsibilities.map(
                        (responsibility, responsibilityIndex) => (
                          <li key={responsibilityIndex}>
                            {responsibility}
                          </li>
                        )
                      )}
                    </ul>
                  )}

              </div>
            ))
          ) : (
            <p>No experience found.</p>
          )}
        </div>

        {/* Projects */}
        <div className="analysis-card">
          <h2>Projects</h2>

          {analysis.projects.length > 0 ? (
            analysis.projects.map((project, index) => (
              <div className="project-detail" key={index}>

                <h3>{project.name}</h3>

                {Array.isArray(project.points) && project.points.length > 0 && (
                <ul>
                  {project.points.map((point, pointIndex) => (
                    <li key={pointIndex}>
                      {point}
                    </li>
                  ))}
                </ul>
                )}

              </div>
            ))
          ) : (
            <p>No projects found.</p>
          )}
        </div>

        {/* Certifications */}
        <div className="analysis-card">
          <h2>Certifications</h2>

          {analysis.certifications.length > 0 ? (
            analysis.certifications.map((certification, index) => (
              <div className="certification-item" key={index}>

                <h3>{certification.name}</h3>

                {certification.organization && (
                  <p>{certification.organization}</p>
                )}

              </div>
            ))
          ) : (
            <p>No certifications found.</p>
          )}
        </div>

        {/* Job Role Recommendations */}
        <div className="job-recommendations-section">
        <h2>Recommended Job Roles</h2>

        {jobMatches.length > 0 ? (
          jobMatches.slice(0, 3).map((job, index) => (
            <div className="analysis-card" key={index}>
                <h2>{job.role}</h2>
                {/* Match Score */}
                <div className="match-score">
                    <div className="match-score-header">
                        <h3>Match Score</h3>
                        <span>{job.matchScore}%</span>
                    </div>
                    <div className="match-progress">
                        <div
                            className="match-progress-fill"
                            style={{ width: `${job.matchScore}%` }}
                        ></div>
                    </div>
                </div>
                {/* Matching Skills */}
                <h3>Your Matching Skills</h3>
                <div className="skills-container">
                    {job.matchingSkills.length > 0 ? (
                        job.matchingSkills.map((skill, skillIndex) => (
                            <span
                                className="skill-badge matching-skill"
                                key={skillIndex}
                            >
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
                            <span
                                className="skill-badge missing-skill"
                                key={skillIndex}
                            >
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
      </div>

      {/* <button
        className="explore-button"
        onClick={() => navigate("/job-recommendations", {
        state: {
            jobMatches: jobMatches
        }
        })}
      >
      Explore All Job Roles →
      </button> */}
      <button
        className="explore-button"
        onClick={() => navigate("/job-search", {
          state: {
            analysis: analysis
          }
        })}
      >
        Find Your Target Company →
      </button>

      </section>

    </main>
  );
}

export default Resumeanalysis;

