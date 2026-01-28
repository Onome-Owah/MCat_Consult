import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1>About MCAT Consult</h1>
          <p>
            A cross-border team helping African students secure real university
            admissions and visa approvals in the UK, US, and beyond.
          </p>
        </div>
      </section>

      <p className="about-intro">
        MCAT Consult is an international education and visa advisory firm built
        by professionals based in Nigeria, the United Kingdom, and the United
        States. We exist to remove guesswork, misinformation, and costly visa
        mistakes by giving students direct access to people who understand how
        admissions and immigration systems actually work in each country.
      </p>

      {/* Partners Section */}
      <section className="partners-section">
        <h2>Our Partners</h2>
        <div className="partners-grid">
          <div className="partner-card">
            <img src="/images/esther.jpeg" alt="Esther Mba" />
            <h3>Esther Mba</h3>
            <p>Lagos, Nigeria</p>
            <p className="bio">
              Esther leads MCAT Consult’s West African operations from Lagos.
              She works directly with students and families, handling document
              preparation, school selection, and application packaging. Her
              focus is ensuring that every application meets the financial,
              academic, and compliance standards required by UK, US, and
              Canadian visa officers.
            </p>
          </div>

          <div className="partner-card">
            <img src="/images/onome.jpeg" alt="Onome Owah" />
            <h3>Onome Owah</h3>
            <p>United Kingdom</p>
            <p className="bio">
              Onome oversees MCAT Consult’s UK operations, working directly with
              British universities, visa regulations, and compliance
              requirements. Based in the UK, he ensures that every student
              application aligns with current Home Office rules, CAS issuance
              requirements, and post-arrival onboarding so students are not
              caught out by technical mistakes that lead to refusals.
            </p>
          </div>

          <div className="partner-card">
            <img src="/images/kenny.jpeg" alt="Kenny Adebayo" />
            <h3>Kenny Adebayo</h3>
            <p>United States</p>
            <p className="bio">
              Kenny manages MCAT Consult’s US admissions and testing advisory
              services. He supports students applying to American colleges and
              universities, advising on admissions pathways, standardized
              testing, and visa readiness, ensuring applicants are positioned
              for both school acceptance and F-1 visa approval.
            </p>
          </div>
        </div>
      </section>

      <section className="why-us">
        <h2>Why Our Model Works</h2>
        <p>
          Most study-abroad agencies operate from a single country and rely on
          outdated information about visa systems abroad. MCAT Consult operates
          differently. With teams physically based in Nigeria, the UK, and the
          US, we align student applications with the real rules, risks, and
          expectations of immigration systems in each destination.
        </p>
        <p>
          This cross-border structure allows us to catch issues that commonly
          lead to refusals — from incorrect financial evidence to weak academic
          justification — before applications are submitted.
        </p>
      </section>

      <section className="trust-block">
        <h2>Built for Compliance, Not Shortcuts</h2>
        <div className="trust-card">
          
          <p>
            MCAT Consult does not sell visas. We provide structured education
            and immigration guidance based on the official requirements of
            universities and immigration authorities in the UK, US, Canada, and
            Europe.
          </p>
          <p>
            Our team works across borders to ensure that applications meet
            financial, academic, and compliance standards before submission —
            reducing the risk of refusals, bans, or long-term immigration
            issues.
          </p>
        </div>
      </section>

      {/* Goal, Vision, Mission Section */}
      <section className="gvm-section">
        <h2>Our Goal, Vision & Mission</h2>
        <div className="gvm-grid">
          <div className="gvm-card">
            <h3>Goal</h3>
            <p>
              To maximize visa approval and university acceptance rates for
              African students by eliminating application errors, weak
              documentation, and poor school matching.
            </p>
          </div>
          <div className="gvm-card">
            <h3>Vision</h3>
            <p>
              To become the most trusted cross-border education consultancy for
              African students seeking legal, compliant study pathways into the
              UK, US, Canada, and Europe.
            </p>
          </div>
          <div className="gvm-card">
            <h3>Mission</h3>
            <p>
              To provide honest, data-driven admissions and visa guidance,
              helping students choose the right schools, submit strong
              applications, and enter their destination countries with
              confidence and full compliance.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
