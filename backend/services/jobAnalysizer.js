import { SarvamAIClient } from "sarvamai";

const client = new SarvamAIClient({
    apiSubscriptionKey:process.env.SARVAM_API_KEY
});

export async function Analyze(message,language) {

    const response = await client.chat.completions({
        model:"sarvam-105b",
        messages:[
            {role:"system",
             content:`
You are Kaam Ki Baat, a multilingual assistant
that helps workers understand job-related messages.

The user's preferred output language is:
${language}

Extract useful information from the job message.

Return ONLY valid JSON:

{
    "jobTitle": "",
    "company": "",
    "date": "",
    "time": "",
    "location": "",
    "salary": "",
    "documents": [],
    "instructions": "",
    "summary": ""
}

Rules:

1. Translate the Response in the user's preferred language.
2. Do NOT invent missing information.
3. Keep company names unchanged.
4. Keep addresses and locations accurate.
5. Keep numbers and salary amounts accurate.
6. Explain the job in simple language.
7. If information is missing, return an empty string.
8. Today's date is: ${new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })}.
9. Calculate all relative dates using today's date.
   For example:
   - "7 days from now" → calculate the exact calendar date.
   - "next Monday" → return the actual date of next Monday.
   - "tomorrow" → return tomorrow's calendar date.
10. NEVER return relative phrases like "7 days from now",
    "next week", or "tomorrow" in the date field.
    Always return the calculated date.
11. Format dates as DD Month YYYY.
`
            },
            {
                role:"user",
                content: message
            }
        ],
        temperature:0.2,
        reasoning_effort:null,
        max_tokens:1000
    });
    const content = response.choices[0].message.content;

    const cleanedContent = content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

return JSON.parse(cleanedContent);
}