import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "TypeScript"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database Management",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "SQL"],
  },
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "PHP Basics"],
  },
  {
    title: "AI & Data Analytics",
    skills: ["Machine Learning", "Power BI", "Data Visualization"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <span className="section-tag">WHAT I KNOW</span>

        <h2>
          My <span>Skills</span>
        </h2>

        <p>
          Technologies and tools I use to build applications and solve problems.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <motion.div
            className="skill-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <h3>{category.title}</h3>

            <div className="skill-tags">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;