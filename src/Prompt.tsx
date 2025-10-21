import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState, useEffect } from "react";
import './App.css'
const Api_key=import.meta.env.VITE_API_KEY;
interface PromptFunProps {
  prompt: string;
}

export default function PromptFun({ prompt }: PromptFunProps) {
  const [response, setResponse] = useState("");
  const [error, setError] = useState(null);

  async function getPrompt() {
    try {
      const ai = new GoogleGenerativeAI(Api_key); // Replace with env variable in production
      const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      setResponse(text);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    getPrompt();
    const intervalId = setInterval(getPrompt, 30000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={`response-box ${error ? "error" : ""}`}>
  {error ? error : response}
</div>);
}
