

import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ 
      display: "flex", 
      gap: "0rem", 
      padding: "1rem", 
      background: "#f88fa",
      boxShadow: "0 8px 8px rgba(0,0,0,0.5)",
      alignItems: "center",
      
    }}>
      
      
      <NavLink
        to="/"
        style={({ isActive }) => ({
          color: isActive ? "#007bff" : "#333",
          textDecoration: "none",
          fontWeight: isActive ? "bold" : "normal",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          backgroundColor: isActive ? "#e3f2fd" : "transparent"
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? "#007bff" : "#333",
          textDecoration: "none",
          fontWeight: isActive ? "bold" : "normal",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          backgroundColor: isActive ? "#e3f2fd" : "transparent"
        })}
      >
        About
      </NavLink>

      <NavLink
        to="/contact"
        style={({ isActive }) => ({
          color: isActive ? "#007bff" : "#333",
          textDecoration: "none",
          fontWeight: isActive ? "bold" : "normal",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          backgroundColor: isActive ? "#e3f2fd" : "transparent"
        })}
      >
        Contact
      </NavLink>

      <NavLink
        to="/courses"
        style={({ isActive }) => ({
          color: isActive ? "#007bff" : "#333",
          textDecoration: "none",
          fontWeight: isActive ? "bold" : "normal",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          backgroundColor: isActive ? "#e3f2fd" : "transparent"
        })}
      >
        Courses
      </NavLink>
    </nav>
  );
}

export default Navbar;