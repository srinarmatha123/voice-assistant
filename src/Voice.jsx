import mic from "./assets/mic.png";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

function Voice() {
  const [recognizedText, setRecognizedText] = useState("");
  const [result, setResult] = useState("");
  const [isListening, setIsListening] = useState(false);

  const navigate = useNavigate();

  const calculate = (text) => {
    try {
      let expression = text.toLowerCase();

      expression = expression
        .replace(/plus/g, "+")
        .replace(/minus/g, "-")
        .replace(/times/g, "*")
        .replace(/multiply by/g, "*")
        .replace(/into/g, "*")
        .replace(/divide by/g, "/");

      const answer = eval(expression);

      setResult(answer);
    } catch (error) {
      setResult("Invalid Expression");
    }
  };

  const startListening = () => {
    setRecognizedText("");
    setResult("");
    setIsListening(true);

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser");
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      console.log("Recognized:", text);

      setRecognizedText(text);
      calculate(text);

      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error(event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  return (
    <>
      <button
        className="back-btn1"
        onClick={() => navigate("/")}
      >
        ← Home
      </button>

      <div className="voice-dashboard">
        <h1>VOICE ASSISTANT</h1>

        <button
          onClick={startListening}
          className={isListening ? "mic-active" : ""}
        >
          <img src={mic} alt="Microphone" />
        </button>

        {isListening && (
          <p className="listening">
             Listening...
          </p>
        )}

        <br />
        <br />

        <div className="voice-text">
          <h2>Recognized Text</h2>
          <p>{recognizedText}</p>
        </div>

        <br />

        <div className="voice-text">
          <h2>Result</h2>
          <p>{result}</p>
        </div>
      </div>
    </>
  );
}

export default Voice;