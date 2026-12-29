import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);
  const video = useRef(null);

  async function startVideo() {
    try {

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="container">
      <div className="video-card">
        <video ref={video} autoPlay playsInline></video>
      </div>
      <div className="bottom">
        <button className="btn-video" onClick={() => setStart(!start)}>
          {!start ? "Mulai" : "Matikan"}
        </button>
      </div>
    </div>
  );
}

export default App;
