import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="logo">
        Run<span className="logo-highlight">X</span>
      </div>

      <nav className={`menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link>
        <Link to="/productos" onClick={() => setMenuOpen(false)}>PRODUCTOS</Link>
        <a href="#contacto" onClick={() => setMenuOpen(false)}>CONTACTO</a>
      </nav>

      <div className="actions">
        <button className="login">Login</button>
        <button className="signup">Sign Up</button>

        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </motion.header>
  );
}

export default Navbar;
