import { useState } from "react";
import "./contact.css";

export const Contact = ({setmailsent,ismailsent}) => {
  const [isloading,setloading]=useState(false)
  const [form,setform] = useState({
    name :"",
    email : "",
    subject : "",
    message : ""
  })

  const handleChange = (e)=>{
    setform({
      ...form,
      [e.target.name] : e.target.value
    })
  }

    const handleSubmit = async (e) => {
      e.preventDefault();
      setloading(true)
      const response = await fetch("https://portfolio-website-ld5u.onrender.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });
      const data =await response.json();
      if(data.success==true){
        setmailsent("true")
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
      else{
        setmailsent("false")
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
      setloading(false)
      setform({
        name :"",
        email : "",
        subject : "",
        message : ""
      })
    };

  return (
    <div className="contact section">
      <div className="section-header">
        <span className="section-eyebrow">Get in touch</span>
        <h2 className="contact-title section-title">
          Contact <em>Me</em>
        </h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let&apos;s Connect</h3>
          <p className="contact-lead">
            I&apos;m always open to discussing new projects, internships,
            freelance work, or full-time opportunities.
          </p>

          <ul className="info-list">
            <li className="info">
              <span className="info-icon" aria-hidden="true"><i className="fa-regular fa-envelope"></i></span>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:tejaswinibattula9@gmail.com">tejaswinibattula9@gmail.com</a></p>
              </div>
            </li>

            <li className="info">
              <span className="info-icon" aria-hidden="true"><i className="fa-solid fa-phone"></i></span>
              <div>
                <h4>Phone</h4>
                <p><a href="tel:+918978899132">+91 8978899132</a></p>
              </div>
            </li>

            <li className="info">
              <span className="info-icon" aria-hidden="true"><i className="fa-solid fa-location-dot"></i></span>
              <div>
                <h4>Location</h4>
                <p>Andhra Pradesh, India</p>
              </div>
            </li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                placeholder="Your Name"
                autoComplete="name"
                onChange={(e)=>{handleChange(e)}}
                required
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                placeholder="Your Email"
                autoComplete="email"
                onChange={(e)=>{handleChange(e)}}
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
              placeholder="Subject"
              onChange={(e)=>{handleChange(e)}}
              required
            />
          </label>

          <label className="field">
            <span>Message</span>
            <textarea
              rows="6"
              name="message"
              value={form.message}
              placeholder="Your Message"
              onChange={(e)=>{handleChange(e)}}
              required
            ></textarea>
          </label>

          <button type="submit" className="btn btn-primary submit-btn" disabled={isloading}>
            {isloading ? (
              <span className="spinner-container" aria-hidden="true">
                <span className="spinner"></span>
              </span>
            ) : (
              <i className="fa-regular fa-paper-plane" aria-hidden="true"></i>
            )}
            Send Message
            {isloading ? <span className="sr-only">Sending</span> : null}
          </button>
        </form>

      </div>
      {
        ismailsent=="true"?<div className="mail-overlay" role="dialog" aria-modal="true" aria-labelledby="mail-message-title">
        <div className="mail-message">
          <span className="mail-icon success" aria-hidden="true"><i className="fa-solid fa-check"></i></span>
          <p id="mail-message-title" className="mail-heading">Thank you for reaching out! 🎉</p>
          <p>Your message has been sent successfully. I&apos;ll review it and get back to you as soon as possible.</p>
          <button className="btn btn-outline" onClick={()=>{setmailsent("")}}>cancel</button>
        </div>
        </div>:ismailsent=="false"?<div className="mail-overlay" role="dialog" aria-modal="true" aria-labelledby="mail-message-title">
        <div className="mail-message">
          <span className="mail-icon error" aria-hidden="true"><i className="fa-solid fa-exclamation"></i></span>
          <p id="mail-message-title" className="mail-heading">Something went wrong.</p>
          <p>Your message couldn&apos;t be sent. Please try again later or contact me directly at tejaswinibattula9@gmail.com.</p>
          <button className="btn btn-outline" onClick={()=>{setmailsent("")}}>cancel</button>
        </div>
      </div>:""
      }
    </div>
  );
};

export default Contact;
