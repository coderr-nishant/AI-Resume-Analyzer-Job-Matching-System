const companyRegistry = require("../data/companyRegistry");

function getCompanyByName(companyName) {

    if (!companyName || typeof companyName !== "string") {
        return null;
    }

    const normalizedName = companyName.trim().toLowerCase();

    return companyRegistry.find(company =>
        company.name.toLowerCase() === normalizedName
    ) || null;
}

function getAllCompanies() {
    return companyRegistry;
}

module.exports = {
    getCompanyByName,
    getAllCompanies
};