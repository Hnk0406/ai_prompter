// src/App.tsx
import React, { useState } from "react";
import PromptFun from "./Prompt";
import './App.css'

function App() {
  const [prompt, setPrompt] = useState("tell me about naruto");
  const [submittedPrompt, setSubmittedPrompt] = useState("");

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setSubmittedPrompt(prompt); // only send when Enter is pressed
    }
  };

  return (
    <div className="app-container">
  <h1>Gemini AI Prompt</h1>
  <input
    type="text"
    value={prompt}
    onChange={(e) => setPrompt(e.target.value)}
    onKeyDown={handleKeyPress}
    placeholder="Type your prompt and press Enter"
    className="prompt-input"
  />
  {submittedPrompt && <PromptFun prompt={submittedPrompt} />}
</div>

  );
}

export default App;
