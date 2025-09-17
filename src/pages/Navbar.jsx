import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
    return (
        <>
            <div className="row  p-3">
                <div className="col-3 d-flex gap-2 ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="29" height="30" viewBox="0 0 29 30" fill="none"><circle cx="12.0143" cy="12.5143" r="12.0143" fill="#3575E2" fill-opacity="0.4"></circle><circle cx="16.9857" cy="17.4857" r="12.0143" fill="#3575E2"></circle></svg>
                    <h3>JobPortal</h3>
                </div>
                <div className="col-6 d-flex  justify-content-center align-items-center gap-4">
                    <Link to="/Searchbar" className="nav-link">Start a Search</Link>
                    <Link to="/Login" className="nav-link">My Jobs</Link>
                    <Link to="/Salary" className="nav-link">Salary Estimates</Link>
                    <Link to="/Form" className="nav-link">Post a Job</Link>
                </div>
                <div className="col-3 d-flex gap-3">
                    <Link to="/Login"><button type="button" className="btn btn-outline-secondary btn-lg">Log in</button></Link>
                    <Link to="/Signup"> <button type="button" className="btn btn-primary btn-lg">Sign up</button></Link>
                </div>
            </div>
        </>
    )
};
export default Navbar;