import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>
            Start your journey today. Fill out the form below and we’ll guide
            you through the process.
          </p>
        </div>
      </section>

      {/* Onboarding Form */}
      <section className="onboarding-form">
        <h2>Get Started Today</h2>
        <p>
          Fill out the form and we’ll guide you through exams, admissions, or
          visa applications.
        </p>

        {/* Note for required fields */}
  <p className="required-note-top">Fields marked with * are required.</p>

<form
  name="onboarding"
  method="POST"
  data-netlify="true"
  netlify-honeypot="bot-field"
  onSubmit={(e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    fetch("/", {
      method: "POST",
      body: data,
    })
      .then(() => {
        window.location.href = "/success"; // redirect to React Success page
      })
      .catch((err) => alert(err));
  }}
>
  <input type="hidden" name="form-name" value="onboarding" />
  <input type="hidden" name="bot-field" />

  <input type="text" name="name" placeholder="Full Name*" required />
  <input type="email" name="email" placeholder="Email Address*" required />
  <input type="tel" name="phone" placeholder="Phone Number*" required />
  <select name="service" required className="select-service">
    <option value="">Select Service*</option>
    <option value="exam">Exam Registration</option>
    <option value="admission">Admission Consultation</option>
    <option value="schengen-visit-visa">Schengen Visit Visa</option>
    <option value="student-visa">Student Visa</option>
    <option value="usa-visit-visa">USA Visit Visa</option>
    <option value="canada-visit-visa">Canada Visit Visa</option>
  </select>

  <textarea name="message" placeholder="Additional Details"></textarea>
  <button type="submit">Submit</button>

  <p className="form-note">We typically respond within 24 hours.</p>
</form>

      </section>
    </div>
  );
}
