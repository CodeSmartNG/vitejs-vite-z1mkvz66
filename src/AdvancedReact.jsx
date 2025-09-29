import "./AdvancedReact.css";
import { Link } from "react-router-dom";

function AdvancedReact() {
  return (
    <div className="course-page">
      <h1 className="course-title">Advanced React</h1>
      <p className="course-content">
        This course covers React Hooks (useContext, useReducer, useMemo), Context API, performance optimization and more.
      </p>
      
      <div style={{ marginTop: "20px" }}>
        <Link 
          to="/courses" 
          style={{ 
            color: "#9333ea", 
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
export default AdvancedReact;