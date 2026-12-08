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
    matchJobRoles,
    matchCompanyRequirements,
    matchJobDescription
} = require("./services/matchingService");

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

    // Validate job role
    if (!jobRole || !jobRole.trim()) {
        return res.status(400).json({
            message: "Job role is required."
        });
    }

    // Validate resume skills
    if (!Array.isArray(resumeSkills)) {
        return res.status(400).json({
            message: "Resume skills must be provided."
        });
    }

    // Perform company-specific matching
    const companyMatches = matchCompanyRequirements(
        resumeSkills,
        company || ""
    );

    // Check whether the requested company exists
    if (company && companyMatches.length === 0) {
        return res.status(404).json({
            message: "Company not found in our dataset."
        });
    }

    res.json({
        message: "Company matching completed successfully.",

        searchDetails: {
            jobRole: jobRole.trim(),
            company: company?.trim() || null,
            companyMatches: companyMatches
        }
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
        console.log("File Received: ",req.file.originalname);
        const { jobRole, companyName } = req.body;
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a resume."
            });
        }

        if (!jobRole || !jobRole.trim()) {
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

        const jobMatches=matchJobRoles(aiResult.skills);
        console.log("Job role Matches:");
        console.log(jobMatches);

        await parser.destroy();

        res.json({
            message:"Resume uploaded and text extracted successfully",
            preferences: {
            jobRole: jobRole.trim(),
            companyName: companyName?.trim() || null
            },
            analysis: aiResult,
            jobMatches:jobMatches
        });
    }
    catch(error){
        console.error("Error processing resume:",error);

        res.status(500).json({
            message:"Failed to process resume!"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});