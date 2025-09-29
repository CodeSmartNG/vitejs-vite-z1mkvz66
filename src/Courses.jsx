
import "./Courses.css";
import "./CourseCard.css"
import { useParams } from 'react-router-dom';
import { useState } from "react";
import CourseCard from "./CourseCard";
import "./Courses.css";

function Courses({ onEnroll }) {
  const [search, setSearch] = useState("");

  const courses = [
    { 
      id: 1, 
      title: "React Basics", 
      description: "Learn React from scratch with hands-on examples.",
      link: "/course/react-basics"
    },
    { 
      id: 2, 
      title: "Advanced React", 
      description: "Dive deeper into React Hooks, Context API & more.",
      link: "/course/advanced-react"
    },
    { 
      id: 3, 
      title: "Frontend Projects", 
      description: "Build real projects to sharpen your skills.",
      link: "/course/frontend-projects"
    },
    { 
      id: 4, 
      title: "JavaScript Mastery", 
      description: "Understand JS deeply and write better code.",
      link: "/course/javascript-mastery"
    },
    { 
      id: 5, 
      title: "TailwindCSS Crash Course", 
      description: "Learn how to style apps faster with Tailwind.",
      link: "/course/tailwind-course"
    },
  ];

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="courses-wrapper">
      <h1 className="text-3xl font-extrabold text-blue-500 mb-4 text-center">
        Courses
      </h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-4">
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="course-search w-full md:w-1/2 p-3 border rounded-xl shadow-sm"
        />
      </div>

      {/* Courses List */}
      {filteredCourses.length > 0 ? (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} onEnroll={onEnroll} />
          ))}
        </div>
      ) : (
        <p className="no-course-text text-center">
          No courses found. Try searching for something else.
        </p>
      )}
    </div>
  );
}


export default Courses;