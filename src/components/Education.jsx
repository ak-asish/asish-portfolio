import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

function Education() {
  const education = [
    {
      degree: "Master of Computer Applications",
      shortName: "MCA",
      institution: "Gandhi Engineering College, Bhubaneswar",
      duration: "2023 – 2025",
    },
    {
      degree: "Bachelor of Science",
      shortName: "B.Sc. Physics",
      institution: "Utkal University affiliated college",
      duration: "2020 – 2023",
    },
    {
      degree: "Higher Secondary Education",
      shortName: "12th — Science",
      institution: "Utkal University affiliated college",
      duration: "2018 – 2020",
    },
    {
      degree: "Secondary Education",
      shortName: "10th",
      institution: "",
      duration: "2017 – 2018",
    },
  ];

  return (
    <section id="education" className="section education-section">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-dot"></span>
          <h2>Education</h2>
        </motion.div>


        <div className="education-grid">

          {education.map((item, index) => (
            <motion.div
              className="education-card"
              key={item.shortName}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >

              <div className="education-icon">
                <GraduationCap size={23} />
              </div>


              <div className="education-content">

                <span className="education-degree">
                  {item.degree}
                </span>

                <h3>{item.shortName}</h3>

                <p>{item.institution}</p>

                <span className="education-date">
                  <Calendar size={13} />
                  {item.duration}
                </span>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;