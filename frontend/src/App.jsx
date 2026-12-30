import { useState,useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [message,setMessage] = useState("");
  const [job,setJob] = useState(null);
  const [language, setLanguage] = useState("English");
  const [transcript,setTranscript]= useState("");
  const [recording,setRecoding] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

// =========================
//This Function Analysis the text messages and 
// retrives important points from them
  async function analyzjob(){
    try{
    const response = await fetch(
      `${API_URL}/api/Analyze`,
      {
        method:"POST",
        headers:{
          "content-type":"application/json"
        },
        body: JSON.stringify({
          message:message,
          language: language
        })
      }
    );
    const text = await response.text();
    console.log("RAW BACKEND RESPONSE:", text);

    const data = text ? JSON.parse(text) : {};
    setJob(data);
    
  }catch(error){
    console.error("job analysis failed:",error)
  }
}

// =========================
//START RECORDING FUNCTION HERE

  async function StartRecording(){
    try{
    const stream= await navigator.mediaDevices.getUserMedia({audio:true});
    const mediaRecorder = new MediaRecorder(stream);

    mediaRecorderRef.current=mediaRecorder;
    audioChunksRef.current=[];

    mediaRecorder.ondataavailable=(event)=>{
      if(event.data.size>0){
        audioChunksRef.current.push(event.data);
      }
    };
    mediaRecorder.onstop = async ()=>{
      const audioBlob= new Blob(audioChunksRef.current,{
        type:"audio/webm"
      });

      //Stop Microphone
      stream.getTracks().forEach(track=>track.stop());
      //Send Audio to BackEnd
      await SendAudio(audioBlob);
    };
    mediaRecorder.start();
    setRecoding(true);
  }catch(error){
    console.error("Microphone acess failed:",error)
  }}

// ========================= 
// STOP RECORDING

  function StopRecording(){
    mediaRecorderRef.current?.stop();
    setRecoding(false);
  }

// ========================= 
//SEND AUDIO

  async function SendAudio(audioBlob) {
    if (!audioBlob) return;

    const formData = new FormData();

    formData.append("audio", audioBlob, "recording.webm");

    // Speech → Text
    const response = await fetch(
        `${API_URL}/api/speech-to-text`,
        {
            method: "POST",
            body: formData
        }
    );

    const data = await response.json();

    console.log("Speech response:", data);

    setTranscript(data.transcript);

    // Text → Job Analysis + Preferred Language
    const analyzeResponse = await fetch(
        `${API_URL}/api/Analyze`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: data.transcript,
                language: language
            })
        }
    );

    const jobData = await analyzeResponse.json();

    console.log("Job response:", jobData);

    setJob(jobData);
}
  return (
  <main className="app-container">

    {/* HEADER */}
    <header className="hero-section">
      <div className="brand-tag">
        <span className="brand-dot"></span>
        AI POWERED JOB ASSISTANT
      </div>

      <h1>Kaam Ki Baat</h1>

      <p>Apni bhasha mein job samjho.</p>
    </header>

    {/* INPUT SECTION */}
    <section className="input-card">

      <label>Preferred Language</label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="English">English</option>
        <option value="Hindi">हिन्दी</option>
        <option value="Marathi">मराठी</option>
        <option value="Malayalam">മലയാളം</option>
        <option value="Tamil">தமிழ்</option>
        <option value="Telugu">తెలుగు</option>
        <option value="Kannada">ಕನ್ನಡ</option>
        <option value="Bengali">বাংলা</option>
        <option value="Gujarati">ગુજરાતી</option>
        <option value="Punjabi">ਪੰਜਾਬੀ</option>
      </select>

      <label>Job Description</label>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste your job message here..."
      />

      <div className="action-buttons">
        <button className="analyze-btn" onClick={analyzjob}>
          ✨ Analyze Job
        </button>

        <button
          className="record-btn"
          onClick={recording ? StopRecording : StartRecording}
        >
          {recording ? "⏹ Stop Recording" : "🎙 Start Recording"}
        </button>
      </div>

    </section>

    {/* TRANSCRIPT */}
    {transcript && (
      <section className="transcript-card">
        <div className="section-heading">
          <span className="section-icon">🎙</span>
          <h2>Voice Transcript</h2>
        </div>

        <p>{transcript}</p>
      </section>
    )}

    {/* JOB DETAILS */}
    {job && (
      <section className="job-card">

        <div className="job-header">
          <div>
            <span className="result-tag">AI ANALYSIS COMPLETE</span>
            <h2>Job Overview</h2>
            <p className="job-subtitle">
              Here's everything you need to know about this opportunity.
            </p>
          </div>

          <div className="job-icon">💼</div>
        </div>

        <div className="job-grid">

          <div className="job-field">
            <span>JOB TITLE</span>
            <h3>{job.jobTitle || "Not specified"}</h3>
          </div>

          <div className="job-field">
            <span>COMPANY</span>
            <h3>{job.company || "Not specified"}</h3>
          </div>

          <div className="job-field">
            <span>SALARY</span>
            <h3 className="salary-value">
              {job.salary || "Not specified"}
            </h3>
          </div>

          <div className="job-field">
            <span>LOCATION</span>
            <h3>{job.location || "Not specified"}</h3>
          </div>

          <div className="job-field">
            <span>DATE</span>
            <h3>{job.date || "Not specified"}</h3>
          </div>

          <div className="job-field">
            <span>TIME</span>
            <h3>{job.time || "Not specified"}</h3>
          </div>

        </div>

        <div className="summary-section">
          <div className="summary-heading">
            <span>✦</span>
            <h3>AI Summary</h3>
          </div>

          <p>{job.summary || "No summary available."}</p>
        </div>

        <div className="job-footer">
          <span>✦ Powered by AI</span>
          <span>Kaam Ki Baat</span>
        </div>

      </section>
    )}

    <footer className="app-footer">
      Made to make job opportunities easier to understand.
    </footer>

  </main>
);
}
export default App;