const { normalizeSkills } = require("./skillNormalizer");
const jobRoles=require("../data/jobRoles");
const companyRequirements = require("../data/companyRequirements");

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

function matchCompanyRequirements(resumeSkills, companyName) {

    const normalizedResumeSkills = normalizeSkills(resumeSkills)
        .map(skill => skill.toLowerCase().trim());

    const companyMatches = companyName
        ? companyRequirements.filter(company =>
            company.company.toLowerCase() === companyName.trim().toLowerCase()
        )
        : companyRequirements;

    const matches = companyMatches.map(company => {

        let matchingSkills = [];
        let missingSkills = [];

        const normalizedCompanySkills = normalizeSkills(company.skills)
            .map(skill => skill.toLowerCase().trim());

        normalizedCompanySkills.forEach((requiredSkill, index) => {

            if (normalizedResumeSkills.includes(requiredSkill)) {
                matchingSkills.push(company.skills[index]);
            } else {
                missingSkills.push(company.skills[index]);
            }

        });

        const matchScore = (matchingSkills.length / company.skills.length) * 100;

        return {
            company: company.company,
            role: company.role,
            matchScore: Math.round(matchScore),
            matchingSkills: matchingSkills,
            missingSkills: missingSkills
        };

    });

    return matches;
}

function matchVerifiedCompanyRequirements(resumeSkills, profile) {

    if (!Array.isArray(resumeSkills)) {
        throw new Error("Resume skills must be an array.");
    }

    if (
        !profile ||
        profile.status !== "available" ||
        !Array.isArray(profile.skills) ||
        profile.skills.length === 0
    ) {
        return {
            status: "unavailable",
            message: "Verified company-role requirements are not available."
        };
    }

    const normalizedResumeSkills = normalizeSkills(resumeSkills)
        .map(skill => skill.toLowerCase().trim());

    const matchingSkills = [];
    const missingSkills = [];

    const normalizedRequiredSkills = normalizeSkills(profile.skills)
        .map(skill => skill.toLowerCase().trim());

    normalizedRequiredSkills.forEach((requiredSkill, index) => {

        if (normalizedResumeSkills.includes(requiredSkill)) {
            matchingSkills.push(profile.skills[index]);
        } else {
            missingSkills.push(profile.skills[index]);
        }

    });

    const matchScore = (
        matchingSkills.length / profile.skills.length
    ) * 100;

    return {
        status: "available",
        company: profile.company,
        role: profile.role,
        matchScore: Math.round(matchScore),
        matchingSkills,
        missingSkills,
        evidence: profile.evidence
    };
}

function matchJobDescription(resumeSkills, jobAnalysis) {

    const normalizedResumeSkills = normalizeSkills(resumeSkills)
        .map(skill => skill.toLowerCase().trim());

    const normalizedRequiredSkills = normalizeSkills(jobAnalysis.requiredSkills)
        .map(skill => skill.toLowerCase().trim());

    const normalizedPreferredSkills = normalizeSkills(jobAnalysis.preferredSkills)
        .map(skill => skill.toLowerCase().trim());

    const matchingSkills = [];
    const missingSkills = [];

    const matchingPreferredSkills = [];
    const missingPreferredSkills = [];

    normalizedRequiredSkills.forEach((skill, index) => {

        if (normalizedResumeSkills.includes(skill)) {
            matchingSkills.push(jobAnalysis.requiredSkills[index]);
        } else {
            missingSkills.push(jobAnalysis.requiredSkills[index]);
        }

    });

    normalizedPreferredSkills.forEach((skill, index) => {

        if (normalizedResumeSkills.includes(skill)) {
            matchingPreferredSkills.push(jobAnalysis.preferredSkills[index]);
        } else {
            missingPreferredSkills.push(jobAnalysis.preferredSkills[index]);
        }

    });

    const matchScore = normalizedRequiredSkills.length > 0
        ? (matchingSkills.length / normalizedRequiredSkills.length) * 100
        : 0;

    return {
        jobTitle: jobAnalysis.jobTitle,
        experienceLevel: jobAnalysis.experienceLevel,

        matchScore: Math.round(matchScore),

        matchingSkills,
        missingSkills,

        matchingPreferredSkills,
        missingPreferredSkills,

        responsibilities: jobAnalysis.responsibilities
    };
}
module.exports={matchJobRoles,matchCompanyRequirements,matchJobDescription,matchVerifiedCompanyRequirements};