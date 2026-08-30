import express from "express";
import { Analyze } from "../services/jobAnalysizer.js";

const router = express.Router();

router.post("/Analyze",async(req,res)=>{
    try{
        const{message,language}= req.body;

        if(!message){
            return res.status(400).json({
                message: "Job message is required"
            });
        }

        const result= await Analyze(message,language);
        res.json(result)

    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Job Analysis failed",
            error: error.message
        })
    }
});

export default router;