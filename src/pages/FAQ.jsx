import React, { useState } from "react";
import "./Services.css"; // separate CSS for accordion styling

// Individual FAQ item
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

// FAQ category
function FAQCategory({ title, questions }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="faq-category">
      <button className="faq-category-title" onClick={() => setOpen(!open)}>
        {title} <span>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="faq-category-questions">
          {questions.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      )}
    </div>
  );
}

// Main FAQ component
export default function FAQ() {
  // Example: divide your 31 FAQs into 4-5 categories
  const faqData = [
  {
    title: "About MCAT Consult",
    questions: [
      {
        question: "What does MCAT Consult actually do?",
        answer: "MCAT Consult supports students from Nigeria through the full study abroad journey, from idea to relocation, including exam registration, university selection, admission application, visa guidance, and scholarship support.",
      },
      {
        question: "Which countries do you support?",
        answer: "We regularly assist students applying to Canada, UK, USA, Australia, Ireland, Germany, France, Netherlands, and other European destinations on request.",
      },
      {
        question: "What makes MCAT Consult different?",
        answer: "We prioritize programs aligned with your academic background, improve visa credibility, focus on realistic post-study pathways, and provide honest advice—even if it means delaying applications.",
      },
      {
        question: "Do you only work with students in Nigeria?",
        answer: "Our primary focus is Nigerian students, but we also support clients in other countries.",
      },
      {
        question: "Who is NOT a good fit for our service?",
        answer: "Those seeking shortcuts, falsified documents, unwilling to follow professional guidance, or expecting guaranteed outcomes without effort are not a good fit.",
      },
    ],
  },
  {
    title: "Exams & Admissions",
    questions: [
      {
        question: "Do I always need IELTS or TOEFL?",
        answer: "Not always. Some universities accept medium of instruction letters, prior education in English, internal assessments, or Duolingo/PTE instead of IELTS.",
      },
      {
        question: "What are the basic eligibility requirements?",
        answer: "Most programs require relevant academic qualifications, English proficiency, a valid passport, proof of funds, and a clear study plan.",
      },
      {
        question: "How much does it cost to study abroad?",
        answer: "Costs vary by country and school. UK: £12k–£25k/yr, Canada: CAD 15k–30k/yr, USA: $20k–50k+/yr, EU countries: low or no tuition plus living expenses. We provide realistic cost breakdowns.",
      },
      {
        question: "Can I apply to more than one school?",
        answer: "Yes. Applying to multiple schools improves your chances and options. The number depends on your budget, timeline, and profile.",
      },
      {
        question: "What should I realistically expect from this process?",
        answer: "Studying abroad requires planning, patience, and strong documentation. Outcomes depend on your profile, honesty, preparation, and embassy discretion.",
      },
    ],
  },
  {
    title: "Visas & Travel",
    questions: [
      {
        question: "How long does the process take?",
        answer: "Admission processing: 3–12 weeks, Visa processing: 2–24 weeks depending on country.",
      },
      {
        question: "What documents are usually required for visas?",
        answer: "Passport, offer letter, proof of funds, academic documents, English results where required, SOP, visa forms & payment, medical/TB test if applicable.",
      },
      {
        question: "Do you guarantee visa approval?",
        answer: "No. Embassies make the final decisions. We ensure your application is structured to meet officer expectations to reduce refusal risks.",
      },
      {
        question: "Can I bring dependents?",
        answer: "Rules differ by country. UK: mostly PhD/research only, USA: F2 dependents, Canada: spouse may get open work permit, EU: varies.",
      },
      {
        question: "Can I work while studying?",
        answer: "Yes, according to country-specific rules: UK: 20 hrs/week, USA: on-campus or OPT/CPT, Canada: off-campus under IRCC, Germany: 120 full days/year, France: 964 hrs/year.",
      },
      {
        question: "Do you process visitor visas as well?",
        answer: "Yes. We provide professional visitor visa support for UK, Canada, USA, Schengen, including profile assessment, document review, and application guidance.",
      },
      {
        question: "Is visitor visa approval guaranteed?",
        answer: "No. Visitor visas are discretionary and stricter than study visas. Approval depends on travel history, finances, and application credibility.",
      },
      {
        question: "Who is a strong candidate for a visitor visa?",
        answer: "Applicants with clear travel purpose, stable income/business, good travel history, consistent verifiable documents, and strong home ties.",
      },
    ],
  },
  {
    title: "Consultancy & Fees",
    questions: [
      {
        question: "How much are your consultancy fees?",
        answer: "We provide free initial consultation, transparent packages, and no hidden charges. Fees are explained clearly before any commitment.",
      },
      {
        question: "Admission Processing Fee",
        answer: "Covers profile assessment, university selection, application strategy, document review, SOP guidance, and application submission.",
      },
      {
        question: "Visa Processing Fee",
        answer: "Covers visa documentation guidance, financial document review, credibility assessment, mock interview preparation, and step-by-step application.",
      },
      {
        question: "Who can sponsor me?",
        answer: "Self, parents, close relatives, employers, or scholarship bodies. The source of funds must be credible and documented.",
      },
      {
        question: "Proof of Funds. Quick reference",
        answer: "UK: tuition + £1,023–£1,334/month, USA: full cost on I-20, Canada: tuition + CAD 20,635, Germany: €11,200 blocked account, Netherlands: tuition + €11k–€13k living, France: €615/month.",
      },
    ],
  },
  {
    title: "Policies & Support",
    questions: [
      {
        question: "What causes visa refusals?",
        answer: "Weak/inconsistent funds, unclear study plan, poorly written SOP, document contradictions, misrepresentation, poor interview performance.",
      },
      {
        question: "If my visa is refused, can I reapply?",
        answer: "Yes. We analyze the refusal, fix weaknesses, and advise whether to reapply, defer, or change strategy.",
      },
      {
        question: "Do you help with accommodation and flights?",
        answer: "We provide guidance, trusted resources, and scam warnings. Clients book and pay directly to stay in control of their money.",
      },
      {
        question: "Refund and support policy",
        answer: "Tuition refunds depend on school policy. Professional fees cover guidance. If a refusal occurs and refund is possible, we guide clients without restarting the process.",
      },
      {
        question: "Data privacy and integrity",
        answer: "Your data is confidential. We never share or alter documents without consent and decline requests that risk misrepresentation.",
      },
      {
        question: "Do you help with visa interviews?",
        answer: "Yes, for countries requiring interviews such as the US, including mock sessions and guidance.",
      },
      {
        question: "I already have an offer. Can you help with visa only?",
        answer: "Yes, standalone visa guidance is available for students with existing admission offers.",
      },
      {
        question: "What if I change my mind during the process?",
        answer: "Changes after work has started may require scope/timeline review. All changes are discussed transparently before proceeding.",
      },
    ],
  },
];


  return (
    <div className="faq-container">
      {faqData.map((category, index) => (
        <FAQCategory key={index} title={category.title} questions={category.questions} />
      ))}
    </div>
  );
}
