function extractListItems(html) {
    if (!html) return [];

    const matches = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];

    return matches.map(match =>
        match[1]
            .replace(/<[^>]*>/g, "")
            .replace(/&amp;/g, "&")
            .replace(/&nbsp;/g, " ")
            .replace(/&#39;/g, "'")
            .replace(/&quot;/g, '"')
            .trim()
    ).filter(Boolean);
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

// Sample HTML taken from the Google Careers test output.
const sampleHTML = `
<h3>Minimum qualifications:</h3>
<ul>
<li>Bachelor's degree or equivalent practical experience.</li>
<li>5 years of experience with software development in one or more programming languages.</li>
</ul>
<br>
<h3>Preferred qualifications:</h3>
<ul>
<li>Software development experience with Java, C/C++, or Go.</li>
<li>Strong knowledge of SQL and Big Data.</li>
</ul>
`;

const result = extractQualifications(sampleHTML);

console.log("========== MINIMUM QUALIFICATIONS ==========\n");
console.log(result.minimumQualifications);

console.log("\n========== PREFERRED QUALIFICATIONS ==========\n");
console.log(result.preferredQualifications);

console.log("\n========== EXTRACTION SUMMARY ==========\n");
console.log("Minimum count:", result.minimumQualifications.length);
console.log("Preferred count:", result.preferredQualifications.length);