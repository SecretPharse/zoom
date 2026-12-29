import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);
  const video = useRef(null);

  async function startVideo() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      video.current.srcObject = stream;
      setStart(!start);
    } catch (error) {
      console.error(error);
    }
  }

  function endVideo() {
    video.current.srcObject.getTracks().forEach((e) => {
      e.stop();
    });

    setStart(!start);
  }

  return (
    <div className="container">
      <p className="logo">Zoom</p>
      <div className="video-card">
        <video ref={video} autoPlay playsInline></video>
      </div>
      <div className="bottom">
        <button className="btn-video" onClick={!start ? startVideo : endVideo}>
          {!start ? "Mulai" : "Matikan"}
        </button>
      </div>
    </div>
  );
}

export default App;
