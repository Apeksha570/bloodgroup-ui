import React from "react";
import { useNavigate } from "react-router-dom";
import fingerprintBg from "../assets/fingerprint.jpg";

function Home() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        backgroundImage: `url(${fingerprintBg})`,
        height: "100vh",
        width: "100%",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#47082aff",
        textShadow: "2px 2px 8px rgba(0,0,0,0.6)",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      <h1 style={{ fontSize: "2.8rem", marginBottom: "20px", textAlign: "center" }}>
        Blood Group Detection <br /> Using Fingerprint
      </h1>
      <button
        style={{
          padding: "14px 28px",
          borderRadius: "8px",
          border: "none",
          background: "linear-gradient(135deg, #551028ff, #084d30ff)",
          color: "white",
          fontSize: "1rem",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.58)",
          transition: "0.3s",
          marginTop: "20px", 
        }}
        
        onClick={() => navigate("/upload")}
        onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
      >
        Start Detection
      </button>
    </div>
  );
}

export default Home;