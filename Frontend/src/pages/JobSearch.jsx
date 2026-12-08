import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function JobSearch() {

    const location = useLocation();
    const navigate = useNavigate();

    const analysis = location.state?.analysis;
    const preferences = location.state?.preferences;

    const jobRole = preferences?.jobRole || "";
    const company = preferences?.companyName || "";

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {

        e.preventDefault();

        if (!company.trim()) {
            setError("Please select a company.");
            return;
        }

        if (!jobRole.trim()) {
            setError("Please select a job role.");
            return;
        }

        if (!analysis?.skills || !Array.isArray(analysis.skills)) {
            setError("Resume skills are not available. Please upload your resume again.");
            return;
        }

        setError("");
        setLoading(true);

        try {

            const response = await fetch("http://localhost:5000/api/jobs/search", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    jobRole: jobRole,
                    company: company,
                    resumeSkills: analysis.skills
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to match company requirements.");
            }

            console.log("Backend Response:", data);

            navigate("/job-recommendations", {
                state: {
                    analysis: analysis,
                    preferences: preferences,
                    jobRole: jobRole,
                    company: company,
                    matchingResult: data.matchingResult
                }
            });

        } catch (error) {

            console.error("Job Search Error:", error);

            setError(error.message || "Something went wrong.");

        } finally {

            setLoading(false);

        }
    }

    return (
        <main className="analysis-page">

            <section className="analysis-container">

                <p className="tagline">AI-Powered Career Assistant</p>

                <h1>Find Your Target Company Match</h1>

                <p className="page-description">
                    Review your job preferences before proceeding to company matching.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="analysis-card">

                        <h2>Your Job Preferences</h2>

                        <p>
                            <strong>Target Job Role:</strong> {jobRole}
                        </p>

                        <p>
                            <strong>Target Company:</strong> {company}
                        </p>

                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="explore-button"
                        disabled={loading}
                    >
                        {loading ? "Matching..." : "Search Companies →"}
                    </button>

                </form>

            </section>

        </main>
    );
}

export default JobSearch;