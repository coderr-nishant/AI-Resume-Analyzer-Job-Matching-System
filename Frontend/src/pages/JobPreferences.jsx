import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JobPreferences() {
    const [jobRole, setJobRole] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    function handleContinue() {
        if (!jobRole.trim()) {
            setError("Please enter your desired job role.");
            return;
        }

        navigate("/upload", {
            state: {
                jobRole: jobRole.trim(),
                companyName: companyName.trim()
            }
        });
    }

    return (
        <main className="preferences-page">
            <section className="preferences-card">

                <p className="tag-line">AI-Powered Career Assistant</p>

                <h1>Set Your Job Preferences</h1>

                <p className="upload-description">
                    Tell us about your career goals so we can find relevant
                    job opportunities for you.
                </p>

                <div className="preferences-form-group">
                    <label htmlFor="jobRole">
                        Which job role are you targeting?
                    </label>

                    <input
                        type="text"
                        id="jobRole"
                        placeholder="e.g. Java Developer, Full Stack Developer"
                        value={jobRole}
                        onChange={(e) => {
                            setJobRole(e.target.value);
                            setError("");
                        }}
                    />
                </div>

                <div className="preferences-form-group">
                    <label htmlFor="companyName">
                        Which company are you interested in? (Optional)
                    </label>

                    <input
                        type="text"
                        id="companyName"
                        placeholder="e.g. Google, Microsoft, Amazon"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                    />
                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <button
                    className="preferences-button"
                    onClick={handleContinue}
                >
                    Continue
                </button>

            </section>
        </main>
    );
}

export default JobPreferences;