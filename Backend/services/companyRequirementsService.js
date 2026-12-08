const companyRequirements = require("../data/companyRequirements");

const { getCompanyByName } = require("./companyRegistryService");

function normalizeText(value) {
    return value.trim().toLowerCase();
}

function getCompanyRoleRequirements(companyName, jobRole) {

    // Validate inputs
    if (
        !companyName ||
        typeof companyName !== "string" ||
        !jobRole ||
        typeof jobRole !== "string"
    ) {
        return {
            status: "invalid_input",
            message: "Company name and job role are required."
        };
    }

    // Check company registry
    const company = getCompanyByName(companyName);

    if (!company) {
        return {
            status: "company_not_found",
            message: "Company not found in our registry."
        };
    }

    // Find the exact company-role combination
    const profile = companyRequirements.find(item =>
        normalizeText(item.company) === normalizeText(company.name) &&
        normalizeText(item.role) === normalizeText(jobRole)
    );

    if (!profile) {
        return {
            status: "unavailable",
            message: "No requirements are available for this company and job role."
        };
    }

    // Do not use illustrative or unverified requirements
    if (
        profile.status !== "verified" ||
        !Array.isArray(profile.evidence) ||
        profile.evidence.length === 0
    ) {
        return {
            status: "unavailable",
            message: "Verified requirements are not available for this company and job role."
        };
    }

    // Check that the evidence contains its essential provenance fields
    const hasValidEvidence = profile.evidence.some(source =>
        source.sourceUrl &&
        source.sourceType &&
        source.retrievedAt &&
        source.jobTitle
    );

    if (!hasValidEvidence) {
        return {
            status: "unavailable",
            message: "Supporting evidence is incomplete."
        };
    }

    return {
        status: "available",
        company: company.name,
        role: profile.role,
        skills: profile.skills,
        evidence: profile.evidence
    };
}

module.exports = {
    getCompanyRoleRequirements
};