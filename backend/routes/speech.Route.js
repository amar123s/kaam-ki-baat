import express, { response } from "express";
import multer from "multer";
import fs from "fs";
import { speechToText } from "../services/servam.js";

const router=express.Router();
const upload= multer({dest:"uploads/"});

router.post("/speech-to-text",upload.single("audio"),async(req,res)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                message:"No Audio File Uploaded"
            });
        }

        const response=await speechToText(req.file.path);
        fs.unlinkSync(req.file.path);
        res.json({transcript:response.transcript});

    }catch(error){
        console.error(error);
        res.status(500).json({
            message:"Speech to Text Failed",
            error:error.message
        })
    }
});

export default router;