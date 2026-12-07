import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import Reveal from "./Reveal";

const jobs = [
  {
    role: "Head of Software",
    org: "Voltex Solution",
    when: "2024 – now",
    text: "Leading software development and technical direction: client delivery, architecture and the company's own platforms.",
  },
  {
    role: "Full Stack Developer Intern",
    org: "iHub",
    when: "2024",
    text: "Built MERN applications end to end, from API design to debugging and deployment.",
  },
  {
    role: "AI/ML Developer Intern",
    org: "CODTECH IT Solutions",
    when: "2024 – 2025",
    text: "Shipped AI tools including a Whisper speech-to-text app and an LSTM text generator, both with tests, CI and Docker.",
  },
];

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  return (
    <section className="section experience" id="experience">
      <Reveal>
        <p className="eyebrow">Experience</p>
        <h2 className="section__title">
          Where I've <span className="grad">worked</span>
        </h2>
      </Reveal>
      <div className="timeline" ref={ref}>
        <div className="timeline__rail">
          <motion.div className="timeline__fill" style={{ scaleY: scrollYProgress }} />
        </div>
        {jobs.map((j, i) => (
          <Reveal key={j.role} delay={i * 0.05} className="timeline__item">
            <span className="timeline__dot" />
            <div className="timeline__head">
              <div>
                <h3>{j.role}</h3>
                <p className="timeline__org">{j.org}</p>
              </div>
              <span className="timeline__when">{j.when}</span>
            </div>
            <p>{j.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Experience;
