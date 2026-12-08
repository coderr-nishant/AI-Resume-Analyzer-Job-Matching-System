// This file i have created to check whether normalization is working or not

const { matchJobRoles,matchCompanyRequirements, matchJobDescription } = require("./services/matchingService");

const jobAnalysis = {
    jobTitle: "Full Stack Developer",
    requiredSkills: [
        "JavaScript",
        "React.js",
        "Node.js",
        "Express.js",
        "SQL",
        "REST APIs",
        "Git"
    ],
    preferredSkills: [
        "AWS",
        "Docker"
    ],
    responsibilities: [
        "Develop and maintain web applications.",
        "Build REST APIs.",
        "Work with frontend and backend teams."
    ],
    experienceLevel: ""
};
const resumeSkills = [
    "Java",
    "React.js",
    "Node",
    "HTML",
    "CSS",
    "JavaScript",
    "OOP",
    "Git"
];

const result = matchJobRoles(resumeSkills);

// We are doing this to test whether companyRequirements.js and matchingService.js is working correct or not
const companyResult = matchCompanyRequirements(
    resumeSkills,
    "Microsoft"
);

const jobDescriptionResult = matchJobDescription(
    resumeSkills,
    jobAnalysis
);

console.log("\nJob Description Matching Result:");
console.log(JSON.stringify(jobDescriptionResult, null, 2));

console.log("\nCompany Matching Result:");
console.log(JSON.stringify(companyResult, null, 2));

console.log(JSON.stringify(result, null, 2));