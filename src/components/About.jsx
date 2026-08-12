import {
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";

import { profile } from "../data/profile";

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-container">

        {/* Section heading */}

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-dot"></span>
          <h2>About Me</h2>
        </motion.div>


        <div className="about-grid">

          {/* About content */}

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <p>
              I'm a developer focused on building practical, scalable,
              and user-friendly web applications. My primary focus is
              Java and Spring Boot for backend development, combined
              with React and modern JavaScript technologies for creating
              responsive frontend experiences.
            </p>

            <p>
              I enjoy solving technical problems, working with APIs and
              databases, and continuously improving my development skills
              by learning and applying new technologies to real-world
              projects.
            </p>

          </motion.div>


          {/* Information card */}

          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            {/* Education */}

            <div className="info-item">

              <div className="info-icon">
                <GraduationCap size={19} />
              </div>

              <div>
                <strong>MCA Graduate</strong>
                <span>Master of Computer Applications</span>
              </div>

            </div>


            {/* Location */}

            <div className="info-item">

              <div className="info-icon">
                <MapPin size={19} />
              </div>

              <div>
                <strong>Bhubaneswar, Odisha</strong>
                <span>India</span>
              </div>

            </div>


            {/* Availability */}

            <div className="info-item">

              <div className="info-icon">
                <BriefcaseBusiness size={19} />
              </div>

              <div>
                <strong>Open to Opportunities</strong>
                <span>Software & Web Development Roles</span>
              </div>

            </div>


            {/* Email */}

            <div className="info-item">

              <div className="info-icon">
                <Mail size={19} />
              </div>

              <div>
                <strong>Email</strong>

                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.email}
                </a>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;