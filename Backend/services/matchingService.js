const jobRoles=require("../data/jobRoles");

function matchJobRoles(resumeSkills){
    const normalizedResumeSkills=resumeSkills.map(skill=>skill.toLowerCase().trim());

    const matches=jobRoles.map(job=>{
        let matchingSkills=[];
        let missingSkills = [];

        job.skills.forEach(requireSkill=>{
            if(normalizedResumeSkills.includes(requireSkill.toLowerCase())){
                matchingSkills.push(requireSkill);
            } else {
            missingSkills.push(requireSkill);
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