import React from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./navbar.css";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-3 shadow-sm">
            <div className="container-fluid">
                {/* Logo */}
                <div className="d-flex align-items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="29" height="30" viewBox="0 0 29 30" fill="none">
                        <circle cx="12.0143" cy="12.5143" r="12.0143" fill="#3575E2" fillOpacity="0.4"></circle>
                        <circle cx="16.9857" cy="17.4857" r="12.0143" fill="#3575E2"></circle>
                    </svg>
                    <h3 className="m-0">JobPortal</h3>
                </div>

                {/* Hamburger */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Collapse content */}
                <div className="collapse navbar-collapse" id="navbarContent">
                    {/* Links */}
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 d-flex flex-column flex-lg-row gap-2 text-center">
                        <li className="nav-item">
                            <Link to="/Searchbar" className="nav-link">Start a Search</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/Login" className="nav-link">My Jobs</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/Salary" className="nav-link">Salary Estimates</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/Form" className="nav-link">Post a Job</Link>
                        </li>
                    </ul>

                    {/* Buttons */}
                    <div className="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0 text-center">
                        <Link to="/Login">
                            <button type="button" className="btn btn-outline-secondary btn-lg w-100 w-lg-auto">Log in</button>
                        </Link>
                        <Link to="/Signup">
                            <button type="button" className="btn btn-primary btn-lg w-100 w-lg-auto">Sign up</button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
