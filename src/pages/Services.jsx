import React, { useState } from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "./Services.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FAQ from "./FAQ";

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div className="video-arrow next" onClick={onClick}>
      ❯
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div className="video-arrow prev" onClick={onClick}>
      ❮
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{question}</span>
        <span className="faq-icon">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="faq-answer">{answer}</div>}
    </div>
  );
}

export default function Services() {
  return (
    <div className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="services-hero-overlay"></div>
        <div className="services-hero-content">
          <h1>Our Services</h1>
          <p>
            Explore the range of services MCAT Consult offers to guide your
            international studies and exams.
          </p>
        </div>
      </section>

      {/* EXAM REGISTRATION & PREP – white background */}
      <section className="section-strip light">
        <div className="container">
          <div className="exam-services">
            <h2>Exam Registration & Preparation</h2>
            <div className="exam-tiles">
              <Link to="/contact" className="tile">
                SAT
                <p>Guidance & registration support for SAT exams.</p>
              </Link>
              <Link to="/contact" className="tile">
                IELTS
                <p>Step-by-step preparation & registration help.</p>
              </Link>
              <Link to="/contact" className="tile">
                GRE
                <p>Comprehensive prep and registration guidance.</p>
              </Link>
              <Link to="/contact" className="tile">
                GMAT
                <p>Expert help for GMAT exams.</p>
              </Link>
              <Link to="/contact" className="tile">
                TOEFL
                <p>Complete TOEFL prep & registration support.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VISA ASSISTANCE – tan background */}
      <section className="section-strip">
        <div className="container">
          <div className="exam-services">
            <h2>Visit Visa Assistance</h2>
            <div className="exam-tiles white">
              <Link to="/contact" className="tile">
                UK Visit Visa
                <p>Assistance for UK short-term visits.</p>
              </Link>
              <Link to="/contact" className="tile">
                US Visit Visa
                <p>B1/B2 and tourist visa guidance.</p>
              </Link>
              <Link to="/contact" className="tile">
                Canada Visit Visa
                <p>Document prep & consultation for Canada.</p>
              </Link>
              <Link to="/contact" className="tile">
                Schengen Visit Visa
                <p>Support for travel visas in Schengen countries.</p>
              </Link>
              <Link to="/contact" className="tile">
                UK Student Visa
                <p>Help with UK student visa applications.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSION & EDUCATION CONSULTING – white background */}
      <section className="section-strip light">
        <div className="container">
          <div className="exam-services">
            <h2>Admission & Education Consulting</h2>
            <div className="exam-cards">
              <div className="exam-card featured">
                <h3>University Admission Consulting</h3>
                <p>
                  Full end-to-end guidance for UK, USA, Canada and Schengen
                  university applications — from school selection to offer letters.
                </p>
              </div>

              <div className="exam-card featured">
                <h3>Course & School Selection</h3>
                <p>
                  We help you choose the best universities and programs based on
                  your grades, budget and long-term goals.
                </p>
              </div>

              <div className="exam-card featured">
                <h3>Statement of Purpose (SOP)</h3>
                <p>
                  Professional review and guidance to ensure your SOP stands out and
                  meets embassy and university standards.
                </p>
              </div>

              <div className="exam-card featured">
                <h3>Application Submission</h3>
                <p>
                  We manage and submit your applications to avoid errors and delays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDENT TESTIMONIALS */}
      <section className="image-testimonials">
        <h2>Our Students Around the World</h2>
        <Slider
          dots={true}
          infinite={true}
          speed={700}
          autoplay={true}
          autoplaySpeed={3000}
          cssEase="ease-in-out"
          pauseOnHover={false}
          slidesToShow={3}
          slidesToScroll={1}
          responsive={[
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 900, settings: { slidesToShow: 2 } },
            { breakpoint: 600, settings: { slidesToShow: 1 } },
          ]}
        >
          {[
            { img: "S4.webp", quote: "MCAT Consult made my UK admission process stress-free", name: "Amaka O." },
            { img: "S3.jpg", quote: "I passed my IELTS on the first attempt thanks to their guidance", name: "Tunde A." },
            { img: "S9.webp", quote: "They helped me secure a US student visa in just weeks", name: "Blessing K." },
            { img: "S1.jpg", quote: "Everything was well organised from exams to visa", name: "Daniel M." },
            { img: "Daniel.jpeg", quote: "Professional, fast, and very supportive", name: "Daniel Ndukaku." },
            { img: "Ibrahim.jpg", quote: "My Canadian admission was approved without issues", name: "Ibrahim L." },
            { img: "S6.jpg", quote: "They guided me step by step from Nigeria to the UK", name: "Chinwe E." },
            { img: "S10.jpg", quote: "MCAT Consult truly knows what they’re doing", name: "Samuel P." },
            { img: "S2.webp", quote: "Highly recommended for serious students", name: "Aisha R." },
          ].map((student, index) => (
            <div key={index} className="student-slide">
              <img src={`/images/${student.img}`} alt={`Student ${student.name}`} />
              <p className="student-quote">
                “{student.quote}.” <br />
                <span className="student-name">— {student.name}</span>
              </p>
            </div>
          ))}
        </Slider>
      </section>

      {/* ================= FAQ ================= */}
<section className="section-strip light">
  <div className="container">
    <div className="faq">
      <h2>Frequently Asked Questions</h2>
      <FAQ />
    </div>
  </div>
</section>
    </div>
  );
}
