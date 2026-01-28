import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>

        <div className="timeline">
          <motion.div
            className="timeline-item"
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
          >
            <h3>Invotrx — Intern → Trainee</h3>
            <span>3 Months</span>
            <p>
              Working on confidential frontend projects using React and modern
              UI practices. Responsible for building UI components and API
              integrations.
            </p>
          </motion.div>

          <motion.div
            className="timeline-item"
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
          >
            <h3>RINL — Intern</h3>
            <span>1 Month</span>
            <p>
              Worked on IP-based CCTV surveillance systems for heavy industrial
              environments and learned server-based monitoring systems.
            </p>
          </motion.div>

          <motion.div
            className="timeline-item"
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
          >
            <h3>BHEL — Intern</h3>
            <span>1 Month</span>
            <p>
              Gained exposure to industrial electronics, power systems, and
              real-time industrial workflows.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
