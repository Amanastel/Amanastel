import React from 'react';

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>If you'd like to get in touch, you can reach me through the following channels:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:your.email@example.com">your.email@example.com</a></li>
        <li><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">linkedin.com/in/yourprofile</a></li>
        <li><strong>GitHub:</strong> <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">github.com/yourusername</a></li>
        {/* Add other relevant links, like Twitter or a personal website */}
      </ul>
      <p>You can also add a contact form here if you prefer.</p>
    </section>
  );
}

export default Contact;
