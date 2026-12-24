import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    role: "MERN Stack Web Developer Intern",
    company: "Infotact Solutions",
    duration: "Internship",
    description:
      "Worked on full-stack web development using MongoDB, Express.js, React.js and Node.js.",
  },
  {
    role: "Python & Machine Learning Trainee",
    company: "Glovish Technologies",
    duration: "Training",
    description:
      "Gained practical experience in Python, machine learning and data analysis.",
  },
  {
    role: "Technical Training",
    company: "Pentagon Space",
    duration: "Training",
    description:
      "Developed technical knowledge and practical programming skills.",
  },
  {
    role: "AI & ML Project Training",
    company: "ISM University",
    duration: "Project Training",
    description:
      "Worked on machine learning concepts and Python-based projects.",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-heading">
        <span className="section-tag">MY JOURNEY</span>
        <h2>Experience & <span>Training</span></h2>
        <p>My learning journey and professional experience.</p>
      </div>

      <div className="experience-container">
        {experiences.map((item, index) => (
          <motion.div
            className="experience-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="experience-icon">
              <BriefcaseBusiness />
            </div>

            <div>
              <span className="experience-duration">{item.duration}</span>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;