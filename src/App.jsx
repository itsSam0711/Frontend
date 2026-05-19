import { useState, useEffect } from 'react'
import './App.css'
import NavBar from './components/Navbar';
import UploadSection from "./components/UploadSection";
import Hero from './components/Hero';
import Section1 from './pages/Homepage-section1';
import Section3d from './pages/Section-3d';
import RealCases from './pages/RealCases';
import Footer from './pages/Footer';
import AboutUs from './pages/AboutUs';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Home page component
function Home() {
  return (
    <>
      <Hero />
      <Section1 />
      <Section3d />
      <RealCases />
      <Footer />
    </>
  );
}

// Upload page component
function UploadPage() {
  return <UploadSection />;
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 6000);
  }, []);

  function LoadingScreen() {
    return (
      <div className="container-fluid d-flex justify-content-center align-items-center bg-dark" style={{ height: '100vh' }}>
        <img src="navbar-white-hat.png" style={{ animation: 'scaler 6.5s ease-out' }} alt="preloader" height={100} width={100} />
      </div>
    );
  }

  return (
    <Router>
      {loading ? <LoadingScreen /> : <NavBar />}

      {!loading && (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/upload" element={<UploadPage />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;