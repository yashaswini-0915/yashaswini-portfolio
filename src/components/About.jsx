import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Sparkles,
} from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Profile Image */}
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="image-border">
            <img
              src="/images/profile.jpg"
              alt="Yashaswini Navali"
              onError={(e) => {
                console.error("Image not found. Check public/images/profile.jpg");
              }}
            />
          </div>

          <div className="image-tag">
            <Sparkles size={16} />
            <span>Passionate Developer</span>
          </div>
        </motion.div>

        {/* About Content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="section-label">GET TO KNOW ME</p>

          <h2>
            About <span>Me</span>
          </h2>

          <p className="about-description">
            Hello! I'm <strong>Yashaswini Navali</strong>, a BCA graduate
            and aspiring Full Stack Developer passionate about building
            modern, responsive, and user-friendly web applications.
          </p>

          <p className="about-description">
            I work with the MERN stack, including MongoDB, Express.js,
            React.js, and Node.js. I also have experience with Python,
            SQL, and AI/ML projects.
          </p>

          <p className="about-description">
            I enjoy learning new technologies, solving problems, and
            transforming ideas into practical digital solutions.
            My goal is to grow as a developer and contribute to
            innovative projects.
          </p>

          {/* Information Cards */}
          <div className="about-cards">

            <div className="about-card">
              <GraduationCap size={25} />
              <div>
                <h3>Education</h3>
                <p>BCA Graduate · 2026</p>
              </div>
            </div>

            <div className="about-card">
              <Code2 size={25} />
              <div>
                <h3>Specialization</h3>
                <p>Full Stack Development</p>
              </div>
            </div>

          </div>

          <a href="#projects" className="about-button">
            Explore My Projects
            <ArrowUpRight size={18} />
          </a>

        </motion.div>
      </div>
    </section>
  );
}

export default About;