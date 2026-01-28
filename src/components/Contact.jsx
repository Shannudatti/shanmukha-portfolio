import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact
        </motion.h2>

        <motion.div
          className="card contact-card"
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
        >
          <p>
            Interested in working together or hiring me?  
            Feel free to reach out.
          </p>

          <p><strong>Email:</strong> shanmukhanaidudatti@gmail.com</p>
          <p><strong>Location:</strong> Visakhapatnam, India</p>

          <div className="contact-links">
            <a
              className="btn btn-primary"
              href="mailto:shanmukhanaidudatti@gmail.com"
            >
              Email Me
            </a>

            <a
              className="btn"
              href="https://www.linkedin.com/in/shanmukha-naidu-datti-9b5a582b6/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
