const { analyzeJobDescription } = require("./services/aiService");

const jobDescription = `
We are looking for a Full Stack Developer.

Required Skills:
- JavaScript
- React.js
- Node.js
- Express.js
- SQL
- REST APIs
- Git

Preferred Skills:
- AWS
- Docker

Responsibilities:
- Develop and maintain web applications.
- Build REST APIs.
- Work with frontend and backend teams.

Experience:
Freshers can apply.
`;

async function testJobDescription() {
    try {
        const result = await analyzeJobDescription(jobDescription);

        console.log("\nJob Description Analysis:");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Testing failed:", error.message);
    }
}

testJobDescription();