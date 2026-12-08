async function testGoogleCareers() {
    const url = "https://www.google.com/about/careers/applications/jobs/results/?q=Software%20Engineer&location=India";

    try {
        console.log("Sending request to Google Careers...\n");

        const response = await fetch(url, {
            signal: AbortSignal.timeout(20000)
        });

        console.log("HTTP Status:", response.status);
        console.log("Request Successful:", response.ok);
        console.log("Content-Type:", response.headers.get("content-type"));

        const html = await response.text();

        console.log("HTML Length:", html.length);
        console.log(
            "Contains Software Engineer:",
            html.toLowerCase().includes("software engineer")
        );
        console.log(
            "Contains Minimum Qualifications:",
            html.toLowerCase().includes("minimum qualifications")
        );

        console.log("\nFirst 500 characters:\n");
        console.log(html.substring(0, 500));

    } catch (error) {
        console.error("Google Careers Retrieval Failed:");
        console.error(error.message);
    }
}

testGoogleCareers();