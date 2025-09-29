import { useParams, Link } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();

  // Wannan list ɗin dole ya dace da wanda ke CoursesPage
  const courses = [
    { id: 1, title: "React Basics", description: "Learn React from scratch with hands-on examples." },
    { id: 2, title: "Advanced React", description: "Dive deeper into React Hooks, Context API & more." },
    { id: 3, title: "Frontend Projects", description: "Build real projects to sharpen your skills." },
    { id: 4, title: "JavaScript Mastery", description: "Understand JS deeply and write better code." },
    { id: 5, title: "TailwindCSS Crash Course", description: "Learn how to style apps faster with Tailwind." },
  ];

  const course = courses.find(c => c.id === Number(id));

  if (!course) return <p className="text-center text-red-500">Course not found!</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">{course.title}</h1>
      <p className="text-gray-700 mb-6">{course.description}</p>

      <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow">
        Enroll Now
      </button>

      <div className="mt-6">
        <Link to="/courses" className="text-blue-500 hover:underline">
          ← Back to Courses
        </Link>
      </div>
    </div>
  );
}

export default CourseDetails;