import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import speechRoutes from "./routes/speech.Route.js"
import jobRoutes from "./routes/job.routes.js"
dotenv.config()

const PORT= process.env.PORT
const app = express()

app.use(cors(
     {origin:process.env.CLIENT_URL}
));
app.use(express.json());

app.get("/",(req,res)=>{res.json({message:"This is up on the local host"});});
app.use("/api",speechRoutes)
app.use("/api",jobRoutes)

app.listen(PORT,()=>{
     console.log(`Kaam ki Baat Server is up and running on ${PORT}`)
})