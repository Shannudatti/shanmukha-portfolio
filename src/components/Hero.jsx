import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="section" id="home">
      <div className="container grid-2 hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Shanmukha Naidu Datti</h1>

          <h3>Software Developer | ECE Graduate</h3>
          <p>
            Passionate about building scalable web applications and clean user
            interfaces using modern frontend technologies.
          </p>

          <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
            <a
              className="btn btn-primary"
              href="https://github.com/Shannudatti"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              className="btn"
              href="/resume/Shanmukha_Naidu_Datti_Resume.pdf"
              download
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
