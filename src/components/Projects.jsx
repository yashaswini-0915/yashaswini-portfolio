import { motion } from "framer-motion";

const projects = [
  {
    title: "Craved – Food & Dining Platform",
    category: "MERN Stack",
    description:
      "A food delivery and dine-out platform that helps users explore restaurants and food options. Built using MongoDB, Express.js, React.js and Node.js with JWT authentication and API integration.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/yashaswini-0915",
  },
  {
    title: "GlucoGlow – Blood Glucose Tracker",
    category: "Full Stack Development",
    description:
      "A web application designed to track and manage blood glucose information using a full-stack architecture.",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL"],
    github: "https://github.com/yashaswini-0915",
  },
  {
    title: "House Price Prediction",
    category: "AI & Machine Learning",
    description:
      "A machine learning project that predicts house prices using Python and the XGBoost algorithm, with Streamlit for the user interface.",
    technologies: ["Python", "XGBoost", "Machine Learning", "Streamlit"],
    github: "https://github.com/yashaswini-0915",
  },
  {
    title: "Chronic Kidney Disease Prediction",
    category: "AI & Machine Learning",
    description:
      "A machine learning project that predicts chronic kidney disease stages using patient health parameters and the Random Forest algorithm.",
    technologies: ["Python", "Random Forest", "Machine Learning"],
    github: "https://github.com/yashaswini-0915",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <span className="section-tag">MY WORK</span>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <p>
          Some of the projects I've built using modern technologies.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <div className="project-number">
              0{index + 1}
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech, techIndex) => (
                <span key={techIndex}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub ↗
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;