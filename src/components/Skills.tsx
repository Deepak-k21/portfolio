import { FiCode, FiCpu, FiBox } from "react-icons/fi";
import Reveal from "./Reveal";

const groups = [
  {
    icon: <FiCode />,
    title: "Full-stack development",
    text: "Production web apps and APIs, from the database to the last pixel.",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Express", "FastAPI", "MongoDB", "PostgreSQL", "Cloudflare", "Docker"],
  },
  {
    icon: <FiBox />,
    title: "3D & interaction design",
    text: "Interfaces that move with purpose: real-time 3D, scroll stories and micro-interactions.",
    tags: ["Three.js", "React Three Fiber", "GSAP", "Motion", "Tailwind", "Figma"],
  },
  {
    icon: <FiCpu />,
    title: "AI & machine learning",
    text: "Models and LLM features that are tested, safe and actually used.",
    tags: ["Python", "PyTorch", "scikit-learn", "Whisper", "Claude API", "RAG", "pandas"],
  },
];

const Skills = () => (
  <section className="section skills" id="skills">
    <Reveal>
      <p className="eyebrow">What I do</p>
      <h2 className="section__title">
        Three crafts, <span className="grad">one builder</span>
      </h2>
    </Reveal>
    <div className="bento">
      {groups.map((g, i) => (
        <Reveal key={g.title} delay={i * 0.08} className="bento__item">
          <div
            className="bento__card"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
            }}
          >
            <span className="bento__icon">{g.icon}</span>
            <h3>{g.title}</h3>
            <p>{g.text}</p>
            <div className="tags">
              {g.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Skills;
