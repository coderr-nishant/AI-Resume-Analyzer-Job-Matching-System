const { normalizeSkills } = require("./skillNormalizer");
const jobRoles=require("../data/jobRoles");

function matchJobRoles(resumeSkills){
    const normalizedResumeSkills = normalizeSkills(resumeSkills)
    .map(skill => skill.toLowerCase().trim());

    const matches=jobRoles.map(job=>{
        let matchingSkills=[];
        let missingSkills = [];

        const normalizedJobSkills = normalizeSkills(job.skills)
        .map(skill => skill.toLowerCase().trim());

        normalizedJobSkills.forEach((requireSkill, index) => {
            if (normalizedResumeSkills.includes(requireSkill)) {
                matchingSkills.push(job.skills[index]);
            } else {
                missingSkills.push(job.skills[index]);
            }
        });

        const matchScore=(matchingSkills.length/job.skills.length)*100;

        return{
            role: job.role,
            matchScore:Math.round(matchScore),
            matchingSkills:matchingSkills,
             missingSkills: missingSkills
        };
    });
    matches.sort((a,b)=>b.matchScore-a.matchScore);
    return matches;
};

module.exports={matchJobRoles};