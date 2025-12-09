// About.jsx
import React from "react";
import { AboutStyle } from "./aboutStyle";

function About() {
  return (
    <AboutStyle>
      <div className="body">
        <h1 style={{fontSize: '4rem', color: '#ff6b6b'}}>404</h1>
        <h2 className="heading">Page Not Found</h2>
        <p className="paragraph">
          Oops! The page you're looking for doesn't exist.
        </p>
        <p className="paragraph">
          Go back to <a href="/" style={{color: '#007bff'}}>Home</a>
        </p>
      </div>
    </AboutStyle>
  );
}

export default About;
