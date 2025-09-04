import React from "react";
import "../styles/Instructor.css";
import instructorImage from "../assets/profile.png";

const Instructor = () => {
  return (
    <div className="instructor-page">
      <div className="instructor-card">
        <div className="instructor-image">
          <img src={instructorImage} alt="Instructor" />
        </div>
        <div className="instructor-info">
          <h1>Deepanshu</h1>
          <h4>A Noob Developer</h4>
          <p>
            Hello! I'm Deepanshu, a passionate MERN stack developer
            with a love for  building scalable, robust applications.
            I am dedicated to s learn and grow the
            skills. This is master authentication and the
            MERN stack!
          </p>
          <div className="social-links">
            <a
              href="https://github.com/deep379k"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/deepanshu-053829299"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://www.linkedin.com/in/deepanshu-053829299"
              target="_blank"
              rel="noopener noreferrer"
            >
              Youtube
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Instructor;
