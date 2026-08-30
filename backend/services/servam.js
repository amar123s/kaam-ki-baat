import "dotenv/config"
import { SarvamAIClient } from "sarvamai";
import fs from "fs";

const client = new SarvamAIClient({
    apiSubscriptionKey: process.env.SARVAM_API_KEY
});


export async function speechToText(filepath) {
    
const audioFile = fs.createReadStream(filepath);

const response = await client.speechToText.transcribe({
    file: audioFile,
    model: "saaras:v3",
    mode: "transcribe"
});

return response
}