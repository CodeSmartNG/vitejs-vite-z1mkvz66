import "./ReactBasics.css";
import { Link } from "react-router-dom";

function ReactBasics() {
  return (
    <div className="course-page">
      <h1 className="course-title">React Basics</h1>
      <p className="course-content">
        Welcome to the React Basics course!   
        In this course, you will learn components, props, state, and how to build your first React app.
      </p>
      <p>
    
React Basics – Description & Full Details

description:

 Learn React from scratch with hands-on examples.



fullDescription:

React Basics is the perfect starting point for anyone who wants to learn modern web development.
In this course, you will discover what React is, why it’s so popular, and how to use it to build fast, interactive websites.
You’ll start from scratch and learn:

JSX & Components: How to write React code and split UI into reusable components.

Props & State: How to pass data between components and make them dynamic.

Events and User Interaction: Learn how to respond to user actions.

Basic Hooks: Understand useState and useEffect to add reactivity.


By the end of this course, you’ll be able to build small React apps confidently and be ready to move on to more advanced concepts.



lessons:

1. Introduction to React and JSX


2. Creating and Styling Components


3. Working with Props


4. Managing State with useState
5. Handling Events
6. Building Your First Mini Project
</p>


    <div className="flex justify-center">
      <iframe
        src="https://drive.google.com/drive/folders/1mAMUQCuETCDjUrO5051fcRT8NRyasl14 "
        style={{ width: "80%", height: "400px", border: "0" }}
        allow="autoplay"
      ></iframe>
    </div>
  

      <div style={{ marginTop: "20px" }}>
        <Link 
          to="/courses" 
          style={{ 
            color: "#007bff", 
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
const courseVideos = [
  { 
    id: 1, 
    title: "React Basics", 
    src: "https://drive.google.com/uc?export=download&id=1AbCdEfGhIjKlMnOpQr"
  },
  { 
    id: 2, 
    title: "React Hooks", 
    src: "https://drive.google.com/uc?export=download&id=1ZyXwVuTsRqPoLmNkJi"
  }
];

export default ReactBasics;