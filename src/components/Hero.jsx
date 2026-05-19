import { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
  const texts = [
    "Detect DeepFakes Instantly",
    "AI Powered Analysis",
    "Secure & Reliable Detection",
    "Upload. Analyze. Verify."
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      
      <video
        className="hero-video"
        src="hero-section.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="hero-overlay"></div>

      <div className="hero-content ">
        <h1 style={{
            animation: `fadeIn 2s ease-in-out infinite`,
        }} >{texts[index]}</h1>
        <p>Advanced AI to detect manipulated media in seconds</p>
        <a href="#" className="btn btn-light">Try Now!</a>
      </div>

    </section>
  );
}

export default Hero;