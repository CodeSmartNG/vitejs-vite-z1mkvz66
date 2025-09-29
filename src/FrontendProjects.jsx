import "./FrontendProjects.css";
import { Link } from "react-router-dom";

 function FrontendProjects() {
  return (
    <div className="course-page">
      <h1 className="course-title">Frontend Projects</h1>
      <p className="course-content">
        Build real-world projects using HTML, CSS, JavaScript, and React.  
        You'll create a portfolio that will impress recruiters and showcase your skills.
      </p>
      <ul className="project-list">
        <li>✔ Landing Page with Responsive Design</li>
        <li>✔ React To-Do App</li>
        <li>✔ Weather App with API Integration</li>
        <li>✔ E-commerce Product Page</li>
      </ul>
      
      <div style={{ marginTop: "20px" }}>
        <Link 
          to="/courses" 
          style={{ 
            color: "#047857", 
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
export default FrontendProjects;