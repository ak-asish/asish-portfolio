import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
} from "lucide-react";

function ProjectModal({ project, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const screenshots = project?.screenshots || [];

  const currentScreenshot = screenshots[currentIndex];

  const nextScreenshot = () => {
    setCurrentIndex((current) =>
      current === screenshots.length - 1 ? 0 : current + 1
    );
  };

  const previousScreenshot = () => {
    setCurrentIndex((current) =>
      current === 0 ? screenshots.length - 1 : current - 1
    );
  };

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        nextScreenshot();
      }

      if (event.key === "ArrowLeft") {
        previousScreenshot();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, screenshots.length]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="project-modal">

        {/* Header */}

        <div className="project-modal-header">

          <div>
            <span className="project-modal-category">
              {project.category}
            </span>

            <h2>{project.title}</h2>
          </div>

          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={21} />
          </button>

        </div>


        {/* Screenshot */}

        <div className="project-gallery">

          {screenshots.length > 0 && (
            <>
              <img
                src={currentScreenshot.image}
                alt={currentScreenshot.title}
                className="project-gallery-image"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow-left"
                    onClick={previousScreenshot}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow-right"
                    onClick={nextScreenshot}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </>
          )}

        </div>


        {/* Screenshot information */}

        {currentScreenshot && (
          <div className="gallery-caption">
            <span>{currentScreenshot.title}</span>

            {screenshots.length > 1 && (
              <span>
                {currentIndex + 1} / {screenshots.length}
              </span>
            )}
          </div>
        )}


        {/* Thumbnail navigation */}

        {screenshots.length > 1 && (
          <div className="gallery-thumbnails">

            {screenshots.map((screenshot, index) => (
              <button
                type="button"
                key={screenshot.image}
                className={
                  index === currentIndex
                    ? "gallery-thumbnail active"
                    : "gallery-thumbnail"
                }
                onClick={() => setCurrentIndex(index)}
              >
                <img
                  src={screenshot.image}
                  alt={screenshot.title}
                />
              </button>
            ))}

          </div>
        )}


        {/* Project information */}

        <div className="project-modal-info">

          <div className="project-modal-description">

            <h3>About the Project</h3>

            <p>{project.description}</p>

          </div>


          {/* Features */}

          <div className="project-modal-features">

            <h3>Key Features</h3>

            <ul>
              {project.features?.map((feature) => (
                <li key={feature}>
                  {feature}
                </li>
              ))}
            </ul>

          </div>

        </div>


        {/* Technologies */}

        <div className="project-modal-tech">

          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}

        </div>


        {/* Links */}

        <div className="project-modal-links">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-github-link"
            >
              <Code2 size={16} />
              View on GitHub
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-live-link"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}

        </div>

      </div>
    </div>
  );
}

export default ProjectModal;