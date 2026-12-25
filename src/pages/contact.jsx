import { useState } from "react";
import "./contact.css";

const emptyForm = {
  name: "",
  email: "",
  subject: "",
  message: ""
}

export const Contact = ({ setmailsent, ismailsent }) => {
  const [isloading, setloading] = useState(false)
  const [form, setform] = useState(emptyForm)

  const handleChange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setloading(true)
    try {
      const response = await fetch("https://portfolio-website-ld5u.onrender.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      setmailsent(data.success === true ? "true" : "false")
      if (data.success === true) setform(emptyForm)
    } catch {
      setmailsent("false")
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    setloading(false)
  };

  return (
    <div className="contact section">
      <div className="contact-container">
        <div className="contact-info">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title contact-title">
            Let&apos;s build something <em>thoughtful</em>.
          </h2>
          <p className="contact-lead">
            I&apos;m open to internships, collaborations and conversations about web
            development or AI/ML. Send a note and I&apos;ll get back to you.
          </p>

          <a className="contact-email" href="mailto:tejaswinibattula9@gmail.com">
            tejaswinibattula9@gmail.com
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>

          <dl className="info-list">
            <div className="info">
              <dt>Phone</dt>
              <dd><a href="tel:+918978899132">+91 89788 99132</a></dd>
            </div>
            <div className="info">
              <dt>Location</dt>
              <dd>Andhra Pradesh, India</dd>
            </div>
            <div className="info">
              <dt>GitHub</dt>
              <dd>
                <a href="https://github.com/TejaBattula/" target="_blank" rel="noopener noreferrer">
                  TejaBattula
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                placeholder="Your name"
                autoComplete="name"
                onChange={handleChange}
                required
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                placeholder="you@example.com"
                autoComplete="email"
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <label className="field">
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              placeholder="What is this about?"
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Message</span>
            <textarea
              rows="5"
              name="message"
              value={form.message}
              placeholder="Tell me a little about it"
              onChange={handleChange}
              required
            ></textarea>
          </label>

          <button type="submit" className="btn btn-primary submit-btn" disabled={isloading}>
            {isloading ? (
              <span className="spinner" aria-hidden="true"></span>
            ) : null}
            {isloading ? "Sending" : "Send message"}
            {isloading ? null : <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>}
          </button>
        </form>
      </div>

      {ismailsent === "true" || ismailsent === "false" ? (
        <div className="mail-overlay" role="dialog" aria-modal="true" aria-labelledby="mail-message-title">
          <div className="mail-message">
            <span className={ismailsent === "true" ? "mail-icon success" : "mail-icon error"} aria-hidden="true">
              <i className={ismailsent === "true" ? "fa-solid fa-check" : "fa-solid fa-exclamation"}></i>
            </span>
            <p id="mail-message-title" className="mail-heading">
              {ismailsent === "true" ? "Thank you for reaching out." : "Something went wrong."}
            </p>
            <p>
              {ismailsent === "true"
                ? "Your message has been sent. I'll review it and get back to you as soon as possible."
                : "Your message couldn't be sent. Please try again later or write to me directly at tejaswinibattula9@gmail.com."}
            </p>
            <button className="btn btn-outline" onClick={() => { setmailsent("") }}>Close</button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Contact;
