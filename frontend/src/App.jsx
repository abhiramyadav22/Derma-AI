import { useEffect } from "react";
import "./App.css";

export default function App() {

  // 🔥 SCROLL REVEAL ANIMATION
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}
      <nav className="nav reveal">
        <div className="logo">DermaAI</div>
        <div className="nav-links">
          <a>How it works</a>
          <a>Analysis</a>
          <a>FAQs</a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="hero reveal">
        <div className="hero-text">
          <h1>Understand your skin better with AI</h1>
          <p>
            AI-powered skin analysis inspired by dermatology-grade research
            to assess concerns and recommend care.
          </p>
          <button className="primary">Start Now</button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80"
            alt="Skin analysis"
          />
        </div>
      </section>

      {/* ================= INFO ================= */}
      <section className="info reveal">
        <h2>AI Powered Skin Analysis</h2>
        <p>Analyze multiple skin concerns in seconds</p>

        <div className="tags">
          <span>Acne</span>
          <span>Pigmentation</span>
          <span>Dark Circles</span>
          <span>Redness</span>
          <span>Hydration</span>
        </div>
      </section>

      {/* ================= STEPS ================= */}
      {/* ================= SPLIT SECTION 1 ================= */}
<section className="split reveal">
  <div className="split-image">
    <img
      src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80"
      alt="Skin scan"
    />
  </div>

  <div className="split-text">
    <h2>Understand multiple skin concerns</h2>
    <p>
      DermaAI evaluates acne, pigmentation, redness, dark circles and
      overall skin texture using pattern recognition trained on
      dermatology-grade images.
    </p>
  </div>
</section>

{/* ================= SPLIT SECTION 2 ================= */}
<section className="split reverse reveal">
  <div className="split-image">
    <img
      src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=900&q=80"
      alt="AI analysis"
    />
  </div>

  <div className="split-text">
    <h2>AI inspired by clinical research</h2>
    <p>
      Our models are trained on thousands of labeled skin images,
      enabling consistent and objective assessment beyond human bias.
    </p>
  </div>
</section>

{/* ================= BEFORE / AFTER ================= */}
<section className="compare reveal">
  <h2>See the difference</h2>

  <div className="compare-grid">
    <div>
      <img
        src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80"
        alt="Before"
      />
      <p>Before analysis</p>
    </div>

    <div>
      <img
        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80"
        alt="After"
      />
      <p>After insights</p>
    </div>
  </div>
</section>

      <section className="steps reveal">
        <h2>How it works</h2>

        <div className="step-grid">
          <div className="step">
            <h3>1</h3>
            <p>Take a well-lit photo of your face</p>
          </div>

          <div className="step">
            <h3>2</h3>
            <p>AI analyzes your skin concerns</p>
          </div>

          <div className="step">
            <h3>3</h3>
            <p>Get detailed insights & care advice</p>
          </div>
        </div>
      </section>

      {/* ================= ANALYSIS ================= */}
      <section className="analysis reveal">
        <div className="card">
          <div className="upload">Upload skin image</div>
          <button className="primary full">Start Analysis</button>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="faq reveal">
        <h2>FAQs</h2>

        <div className="faq-item">What is DermaAI?</div>
        <div className="faq-item">Is this a medical diagnosis?</div>
        <div className="faq-item">How accurate is the analysis?</div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="reveal">
        Educational use only. Not a medical diagnosis.
      </footer>

    </div>
  );
}
