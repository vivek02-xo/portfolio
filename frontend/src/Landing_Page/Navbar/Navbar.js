import React from "react";
import "./Navbar.css";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="whole_nav">
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">@vivek02xo</Link>
        </div>

        <div className="navbar-content">
          <div className="navbar-learning">
            <Link to="/learning">Learning</Link>
          </div>

          <div className="navbar-projects">
            <Link to="/projects">Projects</Link>
          </div>

          <div className="navbar-research">
            <Link to="/research">Research</Link>
          </div>

          <div className="navbar-connect">
            <Link to="/connect"> Let's Connect</Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
