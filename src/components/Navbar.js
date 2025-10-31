import React from "react";
import { Link } from "react-router-dom";
import { FaFilm } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <FaFilm /> MovieFinder
      </Link>
    </nav>
  );
}
