import "./TailwindCourse.css";
import { Link } from "react-router-dom";

function TailwindCourse() {
  return (
    <div className="course-page">
      <h1 className="course-title">TailwindCSS Crash Course</h1>
      <p className="course-content">
        Master TailwindCSS utility-first classes to style apps faster.  
        Build modern and responsive UI components with ease.
      </p>
      <div className="highlight">
        💡 Pro Tip: Combine Tailwind with React for super fast prototyping!
      </div>
      
      <div style={{ marginTop: "20px" }}>
        <Link 
          to="/courses" 
          style={{ 
            color: "#0ea5e9", 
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
export default TailwindCourse;