import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import "./Success.css";

export default function Success() {
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(true);

  // Stop confetti after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="success-page">
      {showConfetti && <Confetti width={width} height={height} recycle={false} />}
      
      <div className="success-card">
        {/* Checkmark */}
        <div className="success-icon">✅</div>

        {/* Heading */}
        <h1>Thank you!</h1>

        {/* Message */}
        <p>
          Your submission has been received. We’ll review your request and get
          back to you within 24 hours. You can return home or book a consultation to get started right away.
        </p>

        {/* Buttons */}
        <div className="success-buttons">
          <a href="/" className="success-button">
            Back to Home
          </a>
          <a href="/services" className="success-button secondary">
            Book a Consultation
          </a>
        </div>
      </div>
    </div>
  );
}
