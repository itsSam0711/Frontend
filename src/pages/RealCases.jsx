import React, { useState } from 'react';
import './RealCases.css';

// --- Assets (You need to replace these paths) ---
// Since I don't have your images, you'll need to save the images from the examples
// into your project and update these paths.
import robotImage from '../assets/Ai-touch.png'; // Image from Case 1
import handImage from '../assets/Ai-bot.png';   // Image from Case 2
import skullImage from '../assets/skull-image.png'; // Image from Case 3

const casesData = {
  case1: {
    id: 'case1',
    tabLabel: 'Woman loses Rs 1,688.58 USD',
    image: robotImage,
    title: 'Mom, these bad men have me',
    description: 'Jennifer DeStefano received a call claiming her daughter Brianna was kidnapped, demanding a $1 million ransom, which turned out to be a scam involving a voice cloning AI. The terrifying experience, full of threats and ransom negotiations, ended with the relief of discovering Brianna was safe. The incident highlighted the sophisticated nature of modern scams, exploiting AI to clone voices and manipulate families, causing significant distress and confusion.',
    buttonText: 'Protect Your Family Now'
  },
  case2: {
    id: 'case2',
    tabLabel: 'Woman loses Rs 1,688.58 USD in AI voice scam', // The tab title in image 2 is updated
    image: handImage,
    title: 'Woman loses Rs 1,688.58 USD in AI voice scam', // This is also a full heading now
    description: 'A woman in Hyderabad lost Rs 1.4 lakh (1,688.58 USD) to a scammer using AI to mimic her nephew’s voice, claiming he needed money due to an accident. The scam, involving a late-night call and a plea for secrecy, deceived her into transferring funds. Authorities warn that despite the rarity of AI voice scams, the public should verify such urgent financial requests to prevent fraud.',
    buttonText: 'Protect Yourself Now'
  },
  case3: {
    id: 'case3',
    tabLabel: 'Company Loses $25.6 Million by a Deepfake Scam',
    image: skullImage,
    title: 'Company Loses $25.6 Million by a Deepfake Scam',
    description: 'A finance worker at a multinational firm was tricked into sending $25 million due to a deepfake video call with fraudsters posing as the CFO and colleagues. The scam, uncovered after verification with the company’s head office, led to six arrests and highlights the risks of deepfake technology in fraud. This incident is among several exploiting deepfakes for criminal purposes, raising global concern over the technology’s misuse.',
    buttonText: 'Protect Your Company Now'
  }
};

const RealCases = () => {
  // Use state to track the active case, default to case 1
  const [activeCase, setActiveCase] = useState(casesData.case1);

  return (
    <div className="real-cases-section">
      <h1 className="section-title">Real Cases of deepfake Fraud</h1>
      
      <div className="cases-container">
        {/* --- Tab Sidebar --- */}
        <div className="tabs-sidebar">
          {Object.values(casesData).map((caseItem) => (
            <button
              key={caseItem.id}
              className={`tab-button ${activeCase.id === caseItem.id ? 'active' : ''}`}
              onClick={() => setActiveCase(caseItem)}
            >
              {/* Add a simple icon placeholder, matching the designs */}
              <span className="tab-icon">☰</span>
              {caseItem.tabLabel}
            </button>
          ))}
        </div>

        {/* --- Content Area --- */}
        <div className="content-area">
          <div className="image-wrapper">
            <img src={activeCase.image} alt={activeCase.title} className="case-image" />
          </div>
          
          <div className="text-wrapper">
            <h2 className="case-title">{activeCase.title}</h2>
            <p className="case-description">{activeCase.description}</p>
            <button className="action-button">{activeCase.buttonText}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealCases;