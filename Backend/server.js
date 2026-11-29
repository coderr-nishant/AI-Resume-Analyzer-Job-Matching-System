const express = require("express");
const cors = require("cors");
const multer=require("multer");
const {PDFParse}=require("pdf-parse");
const fs=require("fs");
const {analyzeResume}=require("./services/aiService");
const { matchJobRoles } = require("./services/matchingService");

const app = express();

const PORT = 5000;
app.use(cors());
const upload=multer({dest:"uploads/"});



app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Backend is running"
    });
});

app.post("/api/resume/upload", upload.single("resume"),async(req,res)=>{
    try{
        console.log("File Received: ",req.file.originalname);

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