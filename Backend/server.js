const express = require("express");
const cors = require("cors");
const multer=require("multer");
const {PDFParse}=require("pdf-parse");
const fs=require("fs");
const {
    analyzeResume,
    analyzeJobDescription
} = require("./services/aiService");

const {
    matchJobDescription,
    matchVerifiedCompanyRequirements
} = require("./services/matchingService");

const {
    getCompanyByName,
    getAllCompanies
} = require("./services/companyRegistryService");
const {
    getCompanyRoleRequirements
} = require("./services/companyRequirementsService");

const app = express();

const PORT = 5000;
app.use(cors());
app.use(express.json());
const upload=multer({dest:"uploads/"});



app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Backend is running"
    });
});

app.post("/api/jobs/search", (req, res) => {

    const { jobRole, company, resumeSkills } = req.body;

    // Validate company
    if (!company || typeof company !== "string" || !company.trim()) {
        return res.status(400).json({
            status: "invalid_input",
            message: "Company name is required."
        });
    }

    // Validate job role
    if (!jobRole || typeof jobRole !== "string" || !jobRole.trim()) {
        return res.status(400).json({
            status: "invalid_input",
            message: "Job role is required."
        });
    }

    // Validate resume skills
    if (!Array.isArray(resumeSkills)) {
        return res.status(400).json({
            status: "invalid_input",
            message: "Resume skills must be provided."
        });
    }

    // Retrieve requirements for the exact company and role
    const profile = getCompanyRoleRequirements(
        company,
        jobRole
    );

    if (profile.status === "company_not_found") {
        return res.status(404).json(profile);
    }

    if (profile.status !== "available") {
        return res.json({
            message: "Company-role requirements are currently unavailable.",
            matchingResult: profile
        });
    }

    // Match resume against verified requirements
    const matchingResult = matchVerifiedCompanyRequirements(
        resumeSkills,
        profile
    );

    res.json({
        message: "Company-role matching completed successfully.",
        matchingResult
    });

});

app.post("/api/jobs/match-description", async (req, res) => {

    try {
        const { jobDescription, resumeSkills } = req.body;

        // Validate job description
        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                message: "Job description is required."
            });
        }

        // Validate resume skills
        if (!Array.isArray(resumeSkills)) {
            return res.status(400).json({
                message: "Resume skills must be provided."
            });
        }

        // Extract job requirements using AI
        const jobAnalysis = await analyzeJobDescription(jobDescription);

        // Compare job requirements with resume skills
        const matchingResult = matchJobDescription(
            resumeSkills,
            jobAnalysis
        );

        res.json({
            message: "Job description analyzed and matched successfully.",
            jobAnalysis: jobAnalysis,
            matchingResult: matchingResult
        });

    } catch (error) {

        console.error("Job description matching error:", error);

        res.status(500).json({
            message: "Failed to analyze and match job description."
        });
    }

});

app.post("/api/resume/upload", upload.single("resume"),async(req,res)=>{
    try{
         const { jobRole, companyName } = req.body;

    if (!req.file) {
        return res.status(400).json({
            message: "Please upload a resume."
        });
    }

    console.log("File Received:", req.file.originalname);

    if (!companyName || !companyName.trim()) {
        return res.status(400).json({
            message: "Company name is required."
        });
    }

        if (typeof jobRole !== "string" || !jobRole.trim()) {
            return res.status(400).json({
                message: "Job role is required."
            });
        }

        console.log("Selected Job Role:", jobRole);
        console.log("Selected Company:", companyName || "Not specified");

        const dataBuffer=fs.readFileSync(req.file.path);

        const parser=new PDFParse({
            data:dataBuffer
        });

        const result=await parser.getText();

        // console.log("Extracted resume text");
        // console.log(result.text);

        const aiResult=await analyzeResume(result.text);
        console.log("AI Analysis:");
        console.log(aiResult);

        const profile = getCompanyRoleRequirements(
    companyName,
    jobRole
);

let companyMatch;

if (profile.status === "available") {

    companyMatch = matchVerifiedCompanyRequirements(
        aiResult.skills,
        profile
    );

} else {

    companyMatch = profile;

}

console.log("Company-role matching result:");
console.log(companyMatch);

        await parser.destroy();

        res.json({
    message: "Resume uploaded and analyzed successfully.",

    preferences: {
        jobRole: jobRole.trim(),
        companyName: companyName.trim()
    },

    analysis: aiResult,

    companyMatch: companyMatch
});
    }
    catch(error){
        console.error("Error processing resume:",error);

        res.status(500).json({
            message:"Failed to process resume!"
            ,error: error.message
        });
    }
});

// Get all registered companies
app.get("/api/companies", (req, res) => {

    res.json({
        companies: getAllCompanies()
    });

});


// Find a company by name
app.get("/api/companies/lookup", (req, res) => {

    const { name } = req.query;

    if (!name || !name.trim()) {
        return res.status(400).json({
            message: "Company name is required."
        });
    }

    const company = getCompanyByName(name);

    if (!company) {
        return res.status(404).json({
            message: "Company not found in registry."
        });
    }

    res.json({
        message: "Company found successfully.",
        company: company
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});