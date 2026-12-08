
async function testMultipleGoogleJobs() {
    const url = "https://www.google.com/about/careers/applications/jobs/results/?q=Software%20Engineer&location=India";

    try {
        console.log("Fetching Google Careers data...\n");

        const response = await fetch(url, {
            signal: AbortSignal.timeout(20000)
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const html = await response.text();

        const marker = "AF_initDataCallback({key: 'ds:1'";
        const markerIndex = html.indexOf(marker);

        if (markerIndex === -1) {
            throw new Error("Job-data callback not found.");
        }

        const dataIndex = html.indexOf("data:", markerIndex);
        const jsonStart = dataIndex + 5;

        let depth = 0;
        let inString = false;
        let escaped = false;
        let jsonEnd = -1;

        for (let i = jsonStart; i < html.length; i++) {
            const char = html[i];

            if (inString) {
                if (escaped) escaped = false;
                else if (char === "\\") escaped = true;
                else if (char === '"') inString = false;
                continue;
            }

            if (char === '"') inString = true;
            else if (char === "{" || char === "[") depth++;
            else if (char === "}" || char === "]") {
                depth--;

                if (depth === 0) {
                    jsonEnd = i + 1;
                    break;
                }
            }
        }

        if (jsonEnd === -1) {
            throw new Error("Could not extract complete JSON.");
        }

        const data = JSON.parse(html.substring(jsonStart, jsonEnd));
        const jobs = data?.[0];

        if (!Array.isArray(jobs)) {
            throw new Error("Unexpected job-data structure.");
        }

        console.log("Total jobs:", jobs.length);

        console.log("\n========== MULTIPLE JOB INSPECTION ==========\n");

        jobs.slice(0, 10).forEach((job, index) => {
            console.log(`\nJOB ${index + 1}`);
            console.log("Job ID:", job?.[0]);
            console.log("Title:", job?.[1]);
            console.log("Company:", job?.[7]);
            console.log("Location:", job?.[9]?.[0]?.[0]);

            console.log(
                "Responsibilities available:",
                Boolean(job?.[3]?.[1])
            );

            console.log(
                "Qualifications available:",
                Boolean(job?.[4]?.[1])
            );

            console.log(
                "Minimum qualifications available:",
                Boolean(job?.[19]?.[1])
            );
        });

    } catch (error) {
        console.error("Test failed:", error.message);
    }
}

testMultipleGoogleJobs();
