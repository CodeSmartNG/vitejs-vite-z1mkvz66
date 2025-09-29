import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">Welcome to CodeSmart NG</h1>
        <p className="home-subtitle">
          Learn Web Development, React, and Modern Coding Skills — step by step.
        </p>
        <Link to="/courses" className="home-btn">
          View Courses
        </Link>
      </div>
    </div>
  );
}
export default Home;