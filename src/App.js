import React, { useState } from "react";
import "./App.css";

function App() {
  const [driftCount, setDriftCount] = useState(0);
  const [revving, setRevving] = useState(false);
  const [driver, setDriver] = useState("Takumi Fujiwara");
  const [password, setPassword] = useState("");

  // Replace this with your actual drift GIF (local or online)
  const driftGif =
    process.env.PUBLIC_URL + "/mydrift.gif";; // example drifting gif

  const handleDrift = () => {
    setRevving(true);
    setDriftCount((prev) => prev + 1);

    try {
      const audio = new Audio(
        "https://cdn.pixabay.com/download/audio/2022/03/15/audio_58cf00393e.mp3?filename=car-engine-6962.mp3"
      );
      audio.volume = 0.3;
      audio.play().catch(() => {});
    } catch (err) {
      console.error("Audio error:", err);
    }

    setTimeout(() => setRevving(false), 3300); // show gif for 2 seconds
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Welcome back, ${driver}. Engine ready!`);
  };

  return (
    <div
      style={{
        fontFamily: "'Orbitron', sans-serif",
        background: "radial-gradient(circle at top, #0a0a0a 0%, #000000 80%)",
        color: "#f1f1f1",
        minHeight: "100vh",
        textAlign: "center",
        padding: "2rem",
        backgroundImage:
          "url('https://wallpapercave.com/wp/wp9602291.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* HEADER */}
      <header>
        <h1
          style={{
            fontSize: "3rem",
            color: "#00ffff",
            textShadow: "0 0 10px #00ffff, 0 0 30px #00ffff",
            marginBottom: "0.2rem",
          }}
        >
          PROJECT D
        </h1>
        <h2
          style={{
            color: "#ff3300",
            textShadow: "0 0 10px #ff3300, 0 0 20px #ff3300",
            marginTop: 0,
          }}
        >
          “If you think you can overtake me, try it.”
        </h2>
      </header>

      {/* GREETING */}
      <section style={{ marginTop: "3rem" }}>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
          Welcome, {driver.split(" ")[0]}!
        </h3>
        <p style={{ fontStyle: "italic", opacity: 0.8 }}>
          “Engine’s warm — let’s hit the mountain pass.”
        </p>
      </section>

      {/* DRIFT COUNTER */}
      <section style={{ marginTop: "2rem", position: "relative" }}>
        <p style={{ fontSize: "1.2rem" }}>Drift Count: {driftCount}</p>
        <button
          onClick={handleDrift}
          style={buttonStyle("#00ffff")}
          onMouseEnter={(e) => hoverButton(e, "#00ffff")}
          onMouseLeave={(e) => resetButton(e, "#00ffff")}
        >
          Click to Drift
        </button>

        {/* Show GIF when revving */}
        {revving && (
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 9999,
            }}
          >
            <img
              src={driftGif}
              alt="Drifting..."
              style={{
                width: "400px",
                borderRadius: "10px",
                boxShadow: "0 0 20px #00ffff",
              }}
            />
            <p
              className="revBlink"
              style={{
                marginTop: "1rem",
                fontWeight: "bold",
                color: "#00ff00",
                textShadow: "0 0 10px #00ff00, 0 0 20px #00ff00",
              }}
            >
              DRIFTING!!! 🚗💨
            </p>
          </div>
        )}
      </section>

      {/* LOGIN FORM */}
      <section style={loginCardStyle}>
        <h3
          style={{
            color: "#00ffff",
            textShadow: "0 0 10px #00ffff",
            marginBottom: "1rem",
          }}
        >
          INITIAL D LOGIN
        </h3>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.3rem" }}>
              Driver Name
            </label>
            <input
              type="text"
              value={driver}
              onChange={(e) => setDriver(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.3rem" }}>
              Garage Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>
          <button
            type="submit"
            style={buttonStyle("#ff3300")}
            onMouseEnter={(e) => hoverButton(e, "#ff3300")}
            onMouseLeave={(e) => resetButton(e, "#ff3300")}
          >
            Start Engine
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          marginTop: "3rem",
          fontSize: "0.9rem",
          opacity: 0.8,
        }}
      >
        © 2025 <span style={{ color: "#ff3300" }}>Project D</span> | Made with
        speed and tofu 🏁
      </footer>
    </div>
  );
}

/* ---------- Inline Helper Styles ---------- */
const buttonStyle = (color) => ({
  background: "linear-gradient(145deg, #111, #000)",
  border: `2px solid ${color}`,
  color: color,
  padding: "10px 25px",
  fontSize: "1rem",
  letterSpacing: "1px",
  cursor: "pointer",
  borderRadius: "8px",
  textTransform: "uppercase",
  transition: "0.2s",
});

const hoverButton = (e, color) => {
  e.target.style.background = color;
  e.target.style.color = "#000";
  e.target.style.boxShadow = `0 0 15px ${color}`;
};

const resetButton = (e, color) => {
  e.target.style.background = "linear-gradient(145deg, #111, #000)";
  e.target.style.color = color;
  e.target.style.boxShadow = "none";
};

const inputStyle = {
  background: "#111",
  border: "2px solid #444",
  color: "#fff",
  padding: "8px",
  width: "100%",
  borderRadius: "4px",
};

const loginCardStyle = {
  background: "rgba(0, 0, 0, 0.7)",
  border: "2px solid #333",
  borderRadius: "10px",
  padding: "2rem",
  width: "320px",
  margin: "3rem auto",
  boxShadow: "0 0 25px rgba(0, 255, 255, 0.3)",
};

export default App;
