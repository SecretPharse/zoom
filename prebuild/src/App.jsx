import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);

  return (
    <div className="container">
      <div className="video-card">
        <video src=""></video>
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
