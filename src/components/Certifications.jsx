import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Java Programming Intern",
    issuer: "OctaNet Pvt. Ltd.",
    year: "2024",
    link: "https://drive.google.com/file/d/1LoumQPKv8Ngmd0sj5Pwi8NEEq2PiKHS4/view?usp=sharing",
  },
  {
    title: "React - The Complete Guide",
    issuer: "Udemy",
    year: "2024",
    link: "https://drive.google.com/file/d/1DkmWz_UrkwZ0ahsc0PN_iyokDPCVqQqt/view?usp=sharing",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-dot"></span>
          <h2>Certifications</h2>
        </motion.div>

        <div className="certifications-grid">

          {certifications.map((cert, index) => (
            <motion.div
              className="certification-card"
              key={cert.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="certification-icon">
                <Award size={22} />
              </div>

              <div className="certification-content">
                <h3>{cert.title}</h3>

                <p>{cert.issuer}</p>

                <span>{cert.year}</span>
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.title} certificate`}
              >
                <ExternalLink size={17} />
              </a>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;