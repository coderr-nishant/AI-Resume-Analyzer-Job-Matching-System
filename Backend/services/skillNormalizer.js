const skillAliases = {
    "react.js": "React",
    "react js": "React",

    "node": "Node.js",
    "nodejs": "Node.js",

    "express.js": "Express",
    "express js": "Express",

    "oop": "Object-Oriented Programming",

    "dsa": "Data Structures and Algorithms",

    "js": "JavaScript",

    "html5": "HTML",
    "css3": "CSS"
};


function normalizeSkill(skill) {
    const cleanedSkill = skill.trim().toLowerCase();

    return skillAliases[cleanedSkill] || skill.trim();
}


function normalizeSkills(skills) {
    return skills.map(skill => normalizeSkill(skill));
}


module.exports = {
    normalizeSkill,
    normalizeSkills
};