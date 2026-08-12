import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    name: "Languages",
    icon: Code2,
    skills: [
      { name: "Java", icon: "devicon-java-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "C", icon: "devicon-c-plain colored" },
      { name: "C++", icon: "devicon-cplusplus-plain colored" },
    ],
  },

  {
    name: "Frontend",
    icon: Monitor,
    skills: [
      { name: "React", icon: "devicon-react-original colored" },
      { name: "HTML5", icon: "devicon-html5-plain colored" },
      { name: "CSS3", icon: "devicon-css3-plain colored" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
      { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
    ],
  },

  {
    name: "Backend",
    icon: Server,
    skills: [
      { name: "Spring Boot", icon: "devicon-spring-original colored" },
      { name: "Spring MVC", icon: "devicon-spring-original colored" },
      { name: "Hibernate", icon: "devicon-hibernate-plain colored" },
      { name: "JPA", icon: "devicon-java-plain colored" },
      { name: "JDBC", icon: "devicon-java-plain colored" },
    ],
  },

  {
    name: "Database",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "MySQL", icon: "devicon-mysql-plain colored" },
    ],
  },

  {
    name: "Tools & Others",
    icon: Wrench,
    skills: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Maven", icon: "devicon-maven-plain colored" },
      { name: "Postman", icon: "devicon-postman-plain colored" },
      { name: "Vite", icon: "devicon-vitejs-plain colored" },
    ],
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const ActiveIcon = skillCategories[activeCategory].icon;

  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-dot"></span>
          <h2>Skills</h2>
        </motion.div>

        <motion.div
          className="skill-tabs"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className={
                  activeCategory === index
                    ? "skill-tab active"
                    : "skill-tab"
                }
                onClick={() => setActiveCategory(index)}
              >
                <Icon size={15} />
                {category.name}
              </button>
            );
          })}
        </motion.div>

        <motion.div
          key={activeCategory}
          className="skills-grid"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {skillCategories[activeCategory].skills.map((skill) => (
            <div className="skill-card" key={skill.name}>

              <div className="skill-card-icon">
                <i className={skill.icon}></i>
              </div>

              <span>{skill.name}</span>

            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;