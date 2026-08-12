import { useState } from "react";
import { ExternalLink, Code2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { projects } from "../data/projects";
import ProjectModal from "./ProjectModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section projects-section">

      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-dot"></span>
          <h2>Featured Projects</h2>
        </motion.div>


        <div className="projects-grid">

          {projects.map((project, index) => (

            <motion.article
              className="project-card"
              key={project.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >

              {/* Project image */}

              <div className="project-image">

                <img
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                />


                {/* Gallery button */}

                <button
                  type="button"
                  className="project-image-overlay"
                  onClick={() =>
                    setSelectedProject(project)
                  }
                  aria-label={`View ${project.title} screenshots`}
                >
                  <ArrowUpRight size={22} />
                </button>

              </div>


              {/* Project content */}

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>


                {/* Technologies */}

                <div className="project-tech">

                  {project.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}

                </div>


                {/* Links */}

                <div className="project-links">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={16} />
                      GitHub
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}

                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </div>


      {/* Project modal */}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
}

export default Projects;