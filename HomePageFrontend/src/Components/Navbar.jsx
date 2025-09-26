import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../style.css';
import { NavLink } from "react-router-dom";
function Navbar(){
    return(
        <>
             {/* ----------------------------- Navbar ----------------------------- */}
      <header>
        <nav className="navbar navbar-expand-lg sticky-top" style={{ backgroundColor: "white" }}>
          <div className="container">
            <NavLink className="navbar-brand" to="/"><h4 className="brand-text">Local Hunt</h4></NavLink>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <NavLink to="/" className={({ isActive }) => "nav-link nav-text" + (isActive ? " active" : "")}>Home</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/service" className={({ isActive }) => "nav-link nav-text" + (isActive ? " active" : "")}>Service</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/about" className={({ isActive }) => "nav-link nav-text" + (isActive ? " active" : "")}>About</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login"><button className="login-btn">Login</button></NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/signupchoice"><button id="signupchoice" className="signupchoice-btn">Signup</button></NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
        </>
    );
}
export default Navbar;