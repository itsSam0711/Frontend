import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function NavBar() {
    const [expanded, setExpanded] = useState(false);

    return (
        <nav className="container-fluid navbar navbar-expand-lg navbar-dark bg-black fixed-top" 
            style={{
                animation: 'fadeIn 0.5s ease-in-out',
            }}
        > 
            <div className="container-fluid" style={{textShadow: '0 0 5px rgba(255, 255, 255, 0.5)',}}>

            <a className="navbar-brand" href="#">
                <img src="navbar-white-hat.png" height={50} width={50} className='p-1'  alt="navbar-img" 
                    style={{
                        color: 'white',
                    }}  
                />
                Deep Guard Vision</a>
            <button className="navbar-toggler" type="button" onClick={() => setExpanded(!expanded)}>
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`}>
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <a className="nav-link" href="#">Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#">About</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#">Contact</a>
                    </li>
                </ul>
            </div>
            </div>
      </nav>
    );
}