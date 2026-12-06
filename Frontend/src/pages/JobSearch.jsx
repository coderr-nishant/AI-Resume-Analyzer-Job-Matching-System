import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

    function JobSearch() {

        const location = useLocation();
        const navigate = useNavigate();

        const [jobRole, setJobRole] = useState("");
        const [company, setCompany] = useState("");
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
                    jobRole: jobRole.trim(),
                    company: company.trim(),
                    resumeSkills: location.state?.analysis?.skills || []
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to search companies.");
            }

            console.log("Backend Response:", data);

            navigate("/job-recommendations", {
                state: {
                    analysis: location.state?.analysis,
                    jobRole: jobRole.trim(),
                    company: company.trim(),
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
                    Enter your desired job role and optionally specify
                    a company to analyze your resume against its requirements.
                </p>

                <div className="analysis-card">

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="jobRole">
                                Which job role are you looking for? *
                            </label>

                            <input
                                type="text"
                                id="jobRole"
                                placeholder="e.g. Full Stack Developer"
                                value={jobRole}
                                onChange={(e) => setJobRole(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="company">
                                In which company are you looking for a job?
                                (Optional)
                            </label>

                            <input
                                type="text"
                                id="company"
                                placeholder="e.g. Microsoft"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                            />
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

                </div>

            </section>
        </main>
    );
}

export default JobSearch;