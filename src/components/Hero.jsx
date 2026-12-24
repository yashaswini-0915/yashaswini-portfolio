import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="hero-subtitle">Passionate Developer</p>

        <h1>
          Hello, I'm <span>Yashaswini Navali</span>
        </h1>

        <h2>MERN Stack Developer</h2>

        <p>
          BCA graduate (2026) and aspiring Full Stack Developer
          passionate about building modern, responsive and
          user-friendly web applications.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="btn-primary">
            Explore My Work
          </a>

          <a
            href="/resume.pdf"
            download="Yashaswini_Navali_Resume.pdf"
            className="btn-outline"
          >
            ↓ Download Resume
          </a>

        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/yashaswini-0915"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/yashaswini-navali-aa6663383/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </motion.div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/images/profile.jpg"
          alt="Yashaswini Navali"
        />
      </motion.div>

    </section>
  );
}

export default Hero;