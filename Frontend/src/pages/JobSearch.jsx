import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

    function JobSearch() {

        const location = useLocation();
        const navigate = useNavigate();
        const analysis = location.state?.analysis;
        const jobMatches = location.state?.jobMatches || [];
        const preferences = location.state?.preferences;
        const jobRole = preferences?.jobRole || "";
        const company = preferences?.companyName || "";

        const [error, setError] = useState("");
        const [loading, setLoading] = useState(false); //This will help us display a loading message while the backend processes the request.

        async function handleSubmit(e) {
        e.preventDefault();

        if (!jobRole.trim()) {
            setError("Please enter the job role you are looking for.");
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
                    resumeSkills: analysis?.skills || []
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to search companies.");
            }

            console.log("Backend Response:", data);

            navigate("/job-recommendations", {
                state: {
                    analysis: analysis,
                    jobMatches: jobMatches,
                    preferences: preferences,
                    jobRole: jobRole,
                    company: company,
                    searchDetails: data.searchDetails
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
                    Review your job preferences and recommended roles before
                    proceeding to company matching.
                </p>

                    <form onSubmit={handleSubmit}>

                        {/* Your Job Preferences */}
                    <div className="analysis-card">
                        <h2>Your Job Preferences</h2>

                        <p><strong>Target Job Role:</strong> {jobRole}</p>

                        <p>
                            <strong>Target Company:</strong>{" "}
                            {company || "Not specified"}
                        </p>
                    </div>

                    {/* Recommended Job Roles */}
                    <div className="job-recommendations-section">
                        <h2>Recommended Job Roles</h2>

                        {jobMatches.length > 0 ? (
                            jobMatches.slice(0, 3).map((job, index) => (
                                <div className="analysis-card" key={index}>
                                    <h3>{job.role}</h3>
                                    <p>Match Score: {job.matchScore}%</p>
                                </div>
                            ))
                        ) : (
                            <p>No job recommendations available.</p>
                        )}
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button
                        type="submit"
                        className="explore-button"
                        disabled={loading}
                    >
                        {loading ? "Searching..." : "Search Companies →"}
                    </button>

                    </form>

            </section>
        </main>
    );
}

export default JobSearch;