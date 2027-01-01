import React, { useState } from "react";
import emailjs from "emailjs-com";
import { email, github, linkedin } from "../content";

const messages = {
  sent: "Message sent. I'll reply to the email address you gave.",
  failed: `The message didn't send. Email me at ${email} instead.`,
};

const Contact = () => {
  const [status, setStatus] = useState("idle");

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm("service_pivshjh", "template_23fqird", form, "vy8sDrDcbVyn7ky2-");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="wrap">
      <div className="contact">
        <div>
          <h2>Let's talk</h2>
          <div className="links">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={linkedin}>LinkedIn</a>
            <a href={github}>GitHub</a>
          </div>
        </div>
        <form onSubmit={sendEmail}>
          <input type="hidden" name="subject" value="Message from your portfolio" />
          <label htmlFor="name">
            Your name
            <input id="name" name="name" autoComplete="name" required />
          </label>
          <label htmlFor="email">
            Your email
            <input id="email" name="email" type="email" autoComplete="email" required />
          </label>
          <label htmlFor="message">
            Message
            <textarea id="message" name="message" rows="5" required />
          </label>
          <button className="btn" disabled={status === "sending"}>
            {status === "sending" ? "Sending" : "Send message"}
          </button>
          <p className="note" role="status">
            {messages[status]}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
