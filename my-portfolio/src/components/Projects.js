import React from 'react';

function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>
      <p>Here you can showcase the projects you've worked on. For each project, consider including:</p>
      <ul>
        <li>Project Title</li>
        <li>A brief description</li>
        <li>Technologies used (e.g., React, Node.js, Python)</li>
        <li>A link to the live project (if available)</li>
        <li>A link to the code repository (e.g., GitHub)</li>
      </ul>
      {/* Example Project Structure (repeated for each project) */}
      <article className="project">
        <h3>Project Title 1</h3>
        <p>Description of Project 1. What it does, what problems it solves, and your role in it.</p>
        <p><strong>Technologies:</strong> React, Express, MongoDB</p>
        <p><a href="#">View Live</a> | <a href="#">View Code</a></p>
      </article>
      <article className="project">
        <h3>Project Title 2</h3>
        <p>Description of Project 2. Highlight key features and challenges.</p>
        <p><strong>Technologies:</strong> Python, Django, PostgreSQL</p>
        <p><a href="#">View Live</a> | <a href="#">View Code</a></p>
      </article>
    </section>
  );
}

export default Projects;
