import React from "react";
import { Link, NavLink } from "react-router-dom";
import styles from  './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={`navbar navbar-expand-lg ${styles.navBg} py-4 position-fixed top-0 start-0 w-100 z-1 `} >
      <div className="container">
        <NavLink className="navbar-brand text-white text-uppercase fw-bold fs-3 " to="">
          Start Framework

        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-bold">


            <li className="nav-item">
              <NavLink className="nav-link text-white text-uppercase me-2 p-2 " to="about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white text-uppercase me-2 p-2" to="portfolio">
                portfolio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white text-uppercase p-2" to="contact">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
