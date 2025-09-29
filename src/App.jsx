import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Courses from "./Courses";
import CourseDetails from "./CourseDetails";
import ReactBasics from "./ReactBasics";
import AdvancedReact from "./AdvancedReact";
import FrontendProjects from "./FrontendProjects";
import JavaScriptMastery from "./JavaScriptMastery";
import TailwindCourse from "./TailwindCourse";




function App() {
  const handleEnroll = (course) => {
    console.log("User enrolled in:", course.title);
  };

  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/courses" element={<Courses onEnroll={handleEnroll} />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/course/react-basics" element={<ReactBasics />} />
          <Route path="/course/advanced-react" element={<AdvancedReact />} />
          <Route path="/course/frontend-projects" element={<FrontendProjects />} />
          <Route path="/course/javascript-mastery" element={<JavaScriptMastery />} />
          <Route path="/course/tailwind-course" element={<TailwindCourse />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;