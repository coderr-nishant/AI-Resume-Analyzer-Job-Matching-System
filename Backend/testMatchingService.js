// This file i have created to check whether normalization is working or not

const { matchJobRoles } = require("./services/matchingService");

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

console.log(JSON.stringify(result, null, 2));