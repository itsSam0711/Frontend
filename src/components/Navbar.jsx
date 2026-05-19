import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Link } from 'react-router-dom';

export default function NavBar() {
    const [expanded, setExpanded] = useState(false);

    return (
        <nav className="container-fluid navbar navbar-expand-lg navbar-dark bg-black fixed-top"
            style={{
                animation: 'fadeIn 0.5s ease-in-out',
            }}
        >
            <div className="container-fluid" style={{ textShadow: '0 0 5px rgba(255, 255, 255, 0.5)', }}>

                <a className="navbar-brand" href="#">
                    <img src="navbar-white-hat.png" height={50} width={50} className='p-1' alt="navbar-img"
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
                            <Link className="nav-link" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About Team</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/upload"
                            // style={{
                            //     marginLeft: '15px',
                            //     color: 'white',
                            //     padding: '8px 16px',
                            //     borderRadius: '4px',
                            //     transition: 'background-color 0.3s ease',
                            //     border: '1px solid #ffffff',
                            // }}
                            >Check Deepfakes</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}