async function inspectGoogleCareers() {
    const url = "https://www.google.com/about/careers/applications/jobs/results/?q=Software%20Engineer&location=India";

    try {
        console.log("Fetching Google Careers page...\n");

        const response = await fetch(url, {
            signal: AbortSignal.timeout(20000)
        });

        const html = await response.text();

        // Search for important phrases
        const searchTerms = [
            "Minimum qualifications",
            "Preferred qualifications",
            "Software Engineer",
            "Bengaluru",
            "jobId",
            "job title"
        ];

        console.log("========== SEARCH TERM INSPECTION ==========\n");

        for (const term of searchTerms) {
            const index = html.toLowerCase().indexOf(term.toLowerCase());

            console.log(`\n${term}:`, index !== -1 ? "FOUND" : "NOT FOUND");

            if (index !== -1) {
                console.log(
                    html.substring(
                        Math.max(0, index - 200),
                        Math.min(html.length, index + 500)
                    )
                );
            }
        }

        // Extract job-related links
        console.log("\n========== JOB-RELATED LINKS ==========\n");

        const links = [
            ...html.matchAll(/href="([^"]+)"/g)
        ];

        const jobLinks = [
            ...new Set(
                links
                    .map(match => match[1])
                    .filter(link =>
                        link.toLowerCase().includes("/jobs/")
                    )
            )
        ];

        console.log("Total job-related links:", jobLinks.length);

        jobLinks.slice(0, 15).forEach((link, index) => {
            console.log(`${index + 1}. ${link}`);
        });

    } catch (error) {
        console.error("Inspection failed:", error.message);
    }
}

inspectGoogleCareers();