

import "./About.css";

 function About() {
  return (
    <>
      <div className="about-content">
        <h1 className="about-title">About CodeSmart NG</h1>
        <p className="about-description">
          CodeSmart NG is a platform that helps beginners learn web development,
          React, and other modern technologies step by step. Our goal is to
          make coding simple and fun for everyone.
        </p>
        <p className="about-mission">
          Our mission is to empower young developers in Nigeria and Africa to
          build amazing digital solutions and grow their skills to a global
          level.
        </p>
      </div>

      <div className="about-image">
        <img
          src="https://via.placeholder.com/400x300"
          alt="About CodeSmart NG"
        />
      </div>
    </>
  );
}

export default About;