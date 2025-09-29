import "./JavaScriptMastery.css";
import { Link } from "react-router-dom";

function JavaScriptMastery() {
  return (
    <div className="course-page">
      <h1 className="course-title">JavaScript Mastery</h1>
      <p className="course-content">
        Learn modern JavaScript (ES6+), DOM manipulation, async programming, and advanced concepts like closures & prototypes.
      </p>
      <div className="tip-box">
        <strong>Tip:</strong> Practice daily with small challenges to master JS logic.
      </div>
      
      <div style={{ marginTop: "20px" }}>
        <Link 
          to="/courses" 
          style={{ 
            color: "#b45309", 
            textDecoration: "none",
            fontSize: "1rem"
          }}
        >
          ← Back to Courses
        </Link>
      </div>
    </div>
  );
}
export default JavaScriptMastery;