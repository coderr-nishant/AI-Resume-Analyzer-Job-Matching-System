function extractListItems(html) {
    if (!html) return [];

    return [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
        .map(match =>
            match[1]
                .replace(/<[^>]*>/g, "")
                .replace(/&amp;/g, "&")
                .replace(/&nbsp;/g, " ")
                .replace(/&#39;/g, "'")
                .replace(/&quot;/g, '"')
                .trim()
        )
        .filter(Boolean);
}

function extractQualifications(html) {
    const minimumMatch = html.match(
        /<h3>\s*Minimum qualifications:?\s*<\/h3>\s*<ul>([\s\S]*?)<\/ul>/i
    );

    const preferredMatch = html.match(
        /<h3>\s*Preferred qualifications:?\s*<\/h3>\s*<ul>([\s\S]*?)<\/ul>/i
    );

    return {
        minimumQualifications: extractListItems(minimumMatch?.[1]),
        preferredQualifications: extractListItems(preferredMatch?.[1])
    };
}

function extractResponsibilities(html) {
    return extractListItems(html);
}

function extractJson(html) {
    const marker = "AF_initDataCallback({key: 'ds:1'";
    const markerIndex = html.indexOf(marker);

    if (markerIndex === -1) {
        throw new Error("Google job-data callback not found.");
    }

    const dataIndex = html.indexOf("data:", markerIndex);

    if (dataIndex === -1) {
        throw new Error("Google job-data field not found.");
    }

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

    return JSON.parse(html.substring(jsonStart, jsonEnd));
}

async function testGoogleJobExtraction() {
    const url =
"https://www.google.com/about/careers/applications/jobs/results/?q=Software%20Engineer&location=India";;

    try {
        console.log("Fetching Google Careers jobs...\n");

        const response = await fetch(url, {
            signal: AbortSignal.timeout(20000)
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const html = await response.text();
        const data = extractJson(html);
        const jobs = data?.[0];

        if (!Array.isArray(jobs)) {
            throw new Error("Unexpected job-data structure.");
        }

        const extractedJobs = jobs.map(job => {
            const qualificationData = extractQualifications(
                job?.[4]?.[1]
            );

            return {
                jobId: job?.[0],
                jobTitle: job?.[1],
                jobUrl: job?.[2],
                responsibilities: extractResponsibilities(job?.[3]?.[1]),
                minimumQualifications:
                    qualificationData.minimumQualifications,
                preferredQualifications:
                    qualificationData.preferredQualifications,
                company: job?.[7],
                location: job?.[9]?.[0]?.[0]
            };
        });

        console.log("Total extracted jobs:", extractedJobs.length);
        console.log("\n========== ALL JOB IDs ==========\n");

extractedJobs.forEach((job, index) => {
    console.log(`${index + 1}. ${job.jobId}`);
});

        console.log("\n========== FIRST EXTRACTED JOB ==========\n");

        console.log(
            JSON.stringify(extractedJobs[0], null, 2)
        );

        console.log("\n========== EXTRACTION SUMMARY ==========\n");

        console.log(
            "Jobs with titles:",
            extractedJobs.filter(job => job.jobTitle).length
        );

        console.log(
            "Jobs with responsibilities:",
            extractedJobs.filter(job => job.responsibilities.length > 0).length
        );

        console.log(
            "Jobs with minimum qualifications:",
            extractedJobs.filter(job => job.minimumQualifications.length > 0).length
        );

        console.log(
            "Jobs with preferred qualifications:",
            extractedJobs.filter(job => job.preferredQualifications.length > 0).length
        );

    } catch (error) {
        console.error("Extraction failed:", error.message);
    }
}

testGoogleJobExtraction();