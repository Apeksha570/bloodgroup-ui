import React, { useState } from "react";
import uploadBg from "../assets/f1.jpg";

function Upload() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div
      style={{
        backgroundImage: `url(${uploadBg})`,
        height: "100vh",
        width: "100%", 
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textShadow: "2px 2px 8px rgba(0,0,0,0.6)",
        paddingTop: "80px",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      <h1 style={{ fontSize: "2.2rem", marginBottom: "20px" }}>
        Upload Scan
      </h1>


      <input
        type="file"
        onChange={handleFileChange}
        style={{
          padding: "10px",
          background: "rgba(255,255,255,0.8)",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "15px",
        }}
      />

      {file && (
        <p
          style={{
            marginTop: "10px",
            background: "rgba(0,0,0,0.5)",
            padding: "8px 16px",
            borderRadius: "8px",
          }}
        >
          Selected File: {file.name}
        </p>
      )}
    </div>
  );
}

export default Upload;