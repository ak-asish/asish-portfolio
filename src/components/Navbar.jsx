import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../data/profile";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* =========================
            LOGO
        ========================== */}

        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          <span className="logo-symbol">
            &lt;/&gt;
          </span>

          <span>
            Asish Ku<strong>mar Samal</strong>
          </span>
        </a>


        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}

        <nav className="nav-links">

          <a href="#home">
            Home
          </a>

          <a href="#about">
            About
          </a>

          <a href="#skills">
            Skills
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#experience">
            Experience
          </a>

          <a href="#education">
            Education
          </a>

          <a href="#certifications">
            Certifications
          </a>

          <a href="#contact">
            Contact
          </a>

        </nav>


        {/* =========================
            DESKTOP RESUME BUTTON
        ========================== */}

        <a
          href={profile.resume}
          className="resume-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download size={15} />
          <span>Download Resume</span>
        </a>


        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>

      </div>


      {/* =========================
          MOBILE NAVIGATION
      ========================== */}

      <div
        id="mobile-navigation"
        className={`mobile-menu ${
          menuOpen ? "open" : ""
        }`}
      >

        <nav className="mobile-nav-links">

          <a
            href="#home"
            onClick={closeMenu}
          >
            Home
          </a>

          <a
            href="#about"
            onClick={closeMenu}
          >
            About
          </a>

          <a
            href="#skills"
            onClick={closeMenu}
          >
            Skills
          </a>

          <a
            href="#projects"
            onClick={closeMenu}
          >
            Projects
          </a>

          <a
            href="#experience"
            onClick={closeMenu}
          >
            Experience
          </a>

          <a
            href="#education"
            onClick={closeMenu}
          >
            Education
          </a>

          <a
            href="#certifications"
            onClick={closeMenu}
          >
            Certifications
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>


          {/* Mobile resume button */}

          <a
            href={profile.resume}
            className="mobile-resume-button"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;