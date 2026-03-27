import { useState, useEffect } from 'react';
const [loading, setLoading] = useState(true);

  // simulate loading (IMPORTANT CONCEPT)
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 6000); // 6 seconds
  }, []);

  function LoadingScreen() {
    return (
      <div className="container-fluid d-flex flex-column justify-content-center align-items-center bg-white" 
      style={{ 
        animation: 'fadeIn 2s ease-in-out', 
        height: '100vh' }}>
        <img src="navbar-white-hat.png" alt="preloader" height={100} width={100} />
        <div class="spinner-border text-primary m-3"></div>
      </div>
    );
  }
export default LoadingScreen;