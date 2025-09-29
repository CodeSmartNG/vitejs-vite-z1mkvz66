import "./CourseCard.css";


import { Link } from "react-router-dom";
import "./CourseCard.css";

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <h2 className="course-title">{course.title}</h2>
      <p className="course-desc">{course.description}</p>
      <Link to={course.link} style={{ textDecoration: 'none' }}>
        <button className="enroll-btn">
          View Course
        </button>
      </Link>
    </div>
  );
}

export default CourseCard;