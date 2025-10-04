import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      padding: "15px 30px",
      background: "rgba(0,0,0,0.6)",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      zIndex: 1000
    }}>
      <h2>BloodGroup UI</h2>
     <div style={{ marginLeft: "auto" }}>
  <Link to="/" style={{ margin: "0 50px", color: "Green", textDecoration: "none" }}>Dashboard</Link>
  <Link to="/upload" style={{ margin: "0 50px", color:"Orange", textDecoration: "none" }}>Predict</Link>
    </div>
    </nav>
  );
}

export default Navbar;