import { motion } from "framer-motion";
import { Mail, Send, MapPin } from "lucide-react";

function Contact() {
  const email = "yashaswininrnavali2816@gmail.com";

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const senderEmail = e.target.email.value;
    const message = e.target.message.value;

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-tag">GET IN TOUCH</span>

        <h2>
          Let's Work <span>Together</span>
        </h2>

        <p>
          Have an opportunity or project in mind? I'd love to hear from you.
        </p>
      </motion.div>

      <div className="contact-container">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Let's Connect!</h3>

          <p>
            I'm open to Full Stack Developer opportunities, internships,
            collaborations, and exciting projects.
          </p>

          <div className="contact-detail">
            <Mail />
            <div>
              <h4>Email</h4>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin />
            <div>
              <h4>Location</h4>
              <p>Bangalore, Karnataka, India</p>
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/yashaswini-0915"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/yashaswini-navali-aa6663383/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            required
          />

          <button type="submit">
            Send Message <Send size={18} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;