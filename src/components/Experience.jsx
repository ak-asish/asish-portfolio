import { motion } from "framer-motion";
import { BriefcaseBusiness, Calendar } from "lucide-react";

function Experience() {
    return (
        <section id="experience" className="section experience-section">
            <div className="section-container">

                <motion.div
                    className="section-heading"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-dot"></span>
                    <h2>Experience</h2>
                </motion.div>

                <motion.div
                    className="timeline-card"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="timeline-icon">
                        <BriefcaseBusiness size={20} />
                    </div>

                    <div className="timeline-content">
                        <div className="timeline-header">
                            <div>
                                <h3>Trainee</h3>
                                <h4>Technoshrine InfoSolutions</h4>
                            </div>

                            <span className="timeline-date">
                                <Calendar size={13} />
                                2025
                            </span>
                        </div>

                        <p>
                            Completed structured technical training
                            covering software engineering fundamentals, computer networking,
                            Linux, cloud technologies, and enterprise IT concepts.
                        </p>

                        <div className="timeline-tags">
                            <span>Software Engineering</span>
                            <span>Networking</span>
                            <span>Linux</span>
                            <span>Cloud Technologies</span>
                            <span>Enterprise IT</span>
                        </div>
                    </div>
                </motion.div>


            </div>
        </section>
    );
}

export default Experience;