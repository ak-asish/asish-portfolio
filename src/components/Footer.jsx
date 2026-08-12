import { Mail, ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">
                    <a href="#home" className="footer-logo">
                        <span>&lt;/&gt;</span>
                        Asish Kumar Samal
                    </a>

                    <p>
                        Developer focused on building practical and scalable
                        web applications.
                    </p>
                </div>

                <div className="footer-links">
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-socials">

                    <a href={profile.github} target="_blank" aria-label="GitHub">
                        <i className="devicon-github-original"></i>
                    </a>

                    <a href={profile.linkedin} target="_blank" aria-label="LinkedIn">
                        <i className="devicon-linkedin-plain"></i>
                    </a>

                    <a
                        href={`mailto:${profile.email}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Email"
                    >
                        <Mail size={17} />
                    </a>

                    <a href="#home" aria-label="Back to top">
                        <ArrowUp size={17} />
                    </a>

                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Asish Kumar Samal. All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;