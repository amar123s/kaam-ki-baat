import { SarvamAIClient } from "sarvamai";
const client= new SarvamAIClient({
    apiSubscriptionKey: process.env.SARVAM_API_KEY
});

export async function texttoSpeech(text) {

    const response= await client.textToSpeech.convert({
        text:text,
        target_language_code:"hi-IN",
        model:"bulbul:v3"
    });

    return response;
}