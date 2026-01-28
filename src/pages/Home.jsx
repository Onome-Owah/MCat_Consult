import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  const trustData = [
    { end: 1000, label: "Students Advised" },
    { end: 95, label: "Visa Success Rate (%)" },
    { end: 4, label: "Countries Covered" },
  ];
  const [updateKey, setUpdateKey] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setUpdateKey((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="home-container">
      {" "}
      {/* HERO Section */}{" "}
      <section className="hero">
        {" "}
        <div className="hero-overlay"></div>{" "}
        <div className="hero-content">
          {" "}
          <h1>Study Abroad with Confidence</h1>{" "}
          <p>
            {" "}
            MCAT Consult guides you through international admissions and visa
            applications — UK, Schengen countries, Canada, and the USA.{" "}
          </p>{" "}
          <a href="/services" className="cta-button">
            {" "}
            Get Started{" "}
          </a>{" "}
        </div>{" "}
      </section>{" "}
      {/* TRUST BAR - immediately after HERO */}{" "}
      <section className="trust-bar">
        {" "}
        {trustData.map((item, index) => (
          <div className="trust-stat" key={index + "-" + updateKey}>
            {" "}
            <h3>
              {" "}
              <CountUp
                start={0}
                end={item.end}
                duration={2}
                separator=","
              />{" "}
            </h3>{" "}
            <p>{item.label}</p>{" "}
          </div>
        ))}{" "}
      </section>{" "}
      {/* SERVICES Section */}{" "}
      <section className="services">
        {" "}
        <div className="service-item">
          {" "}
          <img src="/images/black_students.jpg" alt="Student Visa" />{" "}
          <div className="service-text tan">
            {" "}
            <h2>UK & Schengen Student Visa</h2>{" "}
            <p>
              {" "}
              We provide complete student visa guidance for applicants applying
              to study in the United Kingdom and Schengen countries across
              Europe. From university admission requirements to visa
              documentation, financial proof, and embassy application
              procedures, MCAT Consult manages the entire process from start to
              finish. Student visa refusals are often caused by weak financial
              statements, missing documents, or poor explanations of study
              plans. We ensure your application clearly demonstrates academic
              purpose, financial stability, and compliance with immigration
              rules. Whether you are applying for undergraduate, postgraduate,
              or professional programs, our experts structure your application
              to meet the exact standards used by visa officers.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="service-item reverse">
          {" "}
          <img src="/images/Flags.webp" alt="Visit Visa" />{" "}
          <div className="service-text">
            {" "}
            <h2>UK, Canada & US Visit Visa</h2>{" "}
            <p>
              {" "}
              We help clients secure visit visas for the United Kingdom, Canada,
              and the United States with professionally prepared applications
              that meet embassy and immigration standards. Whether you are
              travelling for tourism, family visits, business meetings, or
              short-term programs, MCAT Consult ensures your documents,
              financial evidence, and travel plans are correctly structured and
              presented. Many visit visa refusals happen because applicants
              submit incomplete, inconsistent, or poorly explained information.
              We eliminate these risks by preparing your application the same
              way visa officers expect to see it — clear, logical, and fully
              supported by evidence. Our goal is simple: help you travel
              legally, confidently, and without unnecessary delays or
              rejections.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="service-item">
          {" "}
          <img
            src="/images/College_Admission.webp"
            alt="College Guidance"
          />{" "}
          <div className="service-text tan">
            {" "}
            <h2>University Admissions Guidance</h2>{" "}
            <p>
              {" "}
              We help international students secure admission into top
              universities in the UK, Canada, Europe, and the United States by
              building applications that meet real admissions standards — not
              guesswork. From choosing the right universities to preparing
              personal statements, academic transcripts, and reference letters,
              MCAT Consult ensures every part of your application is accurate,
              strategic, and professionally presented. Many students are
              rejected not because they are unqualified, but because their
              applications fail to meet specific institutional requirements. We
              eliminate those mistakes by aligning your profile with what
              admissions officers actually look for when reviewing international
              student applications.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* HOW IT WORKS / PROCESS SECTION */}{" "}
      <section className="process">
        {" "}
        <h2>How MCAT Consult Works</h2>{" "}
        <div className="steps">
          {" "}
          <div className="step">
            {" "}
            <div className="step-number">1</div> <h3>Free Consultation</h3>{" "}
            <p>
              We assess your goals and provide guidance tailored to your study
              abroad plans.
            </p>{" "}
          </div>{" "}
          <div className="step">
            {" "}
            <div className="step-number">2</div> <h3>Application Strategy</h3>{" "}
            <p>
              We help select universities and programs that maximize your
              chances of admission.
            </p>{" "}
          </div>{" "}
          <div className="step">
            {" "}
            <div className="step-number">3</div> <h3>Visa Guidance</h3>{" "}
            <p>
              Step-by-step support with your student or visit visa application.
            </p>{" "}
          </div>{" "}
          <div className="step">
            {" "}
            <div className="step-number">4</div> <h3>Arrival & Support</h3>{" "}
            <p>
              We provide arrival tips and post-landing support to ensure a
              smooth start.
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}

      {/* UNIVERSITIES CAROUSEL SECTION */}{" "}
      <section className="universities">
        {" "}
        <h2>Universities Our Students Attend</h2>{" "}
        <div className="carousel">
          {" "}
          <div className="carousel-track">
            {" "}
            <img src="/images/Ulster-Logo.jpeg" alt="University 1" />{" "}
            <img
              src="/images/University-of-Salford-logo.jpg"
              alt="University 2"
            />{" "}
            <img src="/images/Centennial_College_Logo.jpg" alt="University 3" />{" "}
            <img src="/images/bedford-logo.png" alt="University 4" />{" "}
            <img src="/images/Sheffield-Logo.jpg" alt="University 5" />{" "}
            <img src="/images/Schiller.jpeg" alt="University 6" />{" "}
            <img src="/images/LMU.webp" alt="University 7" />{" "}
            <img src="/images/Law.png" alt="University 8" />{" "}
            <img src="/images/Carleton.jpg" alt="University 9" />{" "}
            <img src="/images/birmingham.png" alt="University 10" />{" "}
            {/* Duplicate for seamless loop */}{" "}
            <img src="/images/Ulster-Logo.jpeg" alt="University 1" />{" "}
            <img
              src="/images/University-of-Salford-logo.jpg"
              alt="University 2"
            />{" "}
            <img src="/images/Centennial_College_Logo.jpg" alt="University 3" />{" "}
            <img src="/images/bedford-logo.png" alt="University 4" />{" "}
            <img src="/images/Sheffield-Logo.jpg" alt="University 5" />{" "}
            <img src="/images/Schiller.jpeg" alt="University 6" />{" "}
            <img src="/images/LMU.webp" alt="University 7" />{" "}
            <img src="/images/Law.png" alt="University 8" />{" "}
            <img src="/images/Carleton.jpg" alt="University 9" />{" "}
            <img src="/images/birmingham.png" alt="University 10" />{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}

      
      {/* FINAL CTA */}{" "}
      <section className="final-cta">
        <h2>Ready to Start Your Journey?</h2>
        <Link to="/contact" className="cta-button">
          Contact Us
        </Link>
      </section>
    </div>
  );
}
