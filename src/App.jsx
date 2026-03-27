
import { useState, useEffect } from 'react'
import './App.css'
import NavBar from './components/Navbar';
import Hero from './components/Hero';

function App() {
  const [loading, setLoading] = useState(true);

  // simulate loading (IMPORTANT CONCEPT)
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 6000); // 6 seconds
  }, []);

  function LoadingScreen() {
    return (
      <div className="container-fluid d-flex flex-column justify-content-center align-items-center bg-dark" 
      style={{
        animation: 'fadeIn s ease-in-out', 
        height: '100vh' }}>
          
        <img src="navbar-white-hat.png" alt="preloader" height={100} width={100} />
        <div class="spinner-border text-primary m-3"></div>

      </div>
    );
  }

  return (
    <>
      {loading ? <LoadingScreen /> : <NavBar />}
      {!loading && <Hero />}

    </>
  )
}

export default App;