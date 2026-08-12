import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Database,
  Code2,
  Coffee,
  Leaf,
} from "lucide-react";

import { profile } from "../data/profile";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">

        {/* =========================
            LEFT CONTENT
        ========================== */}

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="hero-greeting">
            👋 Hi, I'm
          </span>

          <h1>
            Asish Ku<span>mar Samal</span>
          </h1>

          <h2>
            Dev<span>eloper</span>
          </h2>

          <p>
            I build scalable, efficient and user-friendly web
            applications using Java, Spring Boot and modern
            JavaScript frameworks.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-button"
            >
              View My Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="secondary-button"
            >
              Contact Me
              <Mail size={17} />
            </a>

          </div>

          <div className="social-area">

            <span>Let's connect</span>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="devicon-github-original"></i>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="devicon-linkedin-plain"></i>
            </a>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

          </div>

        </motion.div>


        {/* =========================
            PROFILE
        ========================== */}

        <motion.div
          className="hero-profile"
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          {/* Decorative orbit */}

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          {/* Glow */}

          <div className="profile-glow"></div>


          {/* Profile image */}

          <div className="profile-circle">

            <img
              src="/images/profile.jpg"
              alt="Asish Kumar Samal"
              className="profile-image"
            />

          </div>


          {/* Floating technology icons */}

          <motion.div
            className="tech-icon java-icon"
            animate={{
              y: [-8, 8, -8],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <Coffee size={25} />
          </motion.div>


          <motion.div
            className="tech-icon react-icon"
            animate={{
              y: [8, -8, 8],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
            }}
          >
            <Code2 size={25} />
          </motion.div>


          <motion.div
            className="tech-icon spring-icon"
            animate={{
              y: [-6, 6, -6],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <Leaf size={25} />
          </motion.div>


          <motion.div
            className="tech-icon database-icon"
            animate={{
              y: [6, -6, 6],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
            }}
          >
            <Database size={25} />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;