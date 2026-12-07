import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { categories, Project, projects } from "../data/projects";
import ProjectCover from "./ProjectCover";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";

const Featured = ({ p, i, open }: { p: Project; i: number; open: (p: Project) => void }) => (
  <Reveal className={`feature ${i % 2 ? "feature--flip" : ""}`}>
    <button className="feature__media" onClick={() => open(p)} aria-label={`Read the analysis of ${p.title}`}>
      <ProjectCover p={p} large />
    </button>
    <div className="feature__copy">
      <p className="eyebrow">
        <span className="feature__num">0{i + 1}</span> {p.category} · {p.year}
      </p>
      <h3>{p.title}</h3>
      <p className="feature__tagline">{p.tagline}</p>
      <p className="feature__text">{p.built}</p>
      <ul className="feature__list">
        {p.highlights.slice(0, 3).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="feature__actions">
        <button className="btn btn--primary" onClick={() => open(p)}>
          Read the analysis
        </button>
        {p.live && (
          <a className="btn btn--ghost" href={p.live} target="_blank" rel="noreferrer">
            Live <FiArrowUpRight />
          </a>
        )}
        {p.repo && (
          <a className="btn btn--icon" href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} source on GitHub`}>
            <FiGithub />
          </a>
        )}
      </div>
    </div>
  </Reveal>
);

const Work = () => {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured && (filter === "All" || p.category === filter));

  return (
    <section className="section work" id="work">
      <Reveal>
        <p className="eyebrow">Selected work</p>
        <h2 className="section__title">
          Things I've <span className="grad">built</span>
        </h2>
        <p className="section__lede">
          {projects.length} projects across products, AI and client work. Each one has a short analysis: the problem, what I built and
          why it matters.
        </p>
      </Reveal>

      <div className="features">
        {featured.map((p, i) => (
          <Featured key={p.id} p={p} i={i} open={setActive} />
        ))}
      </div>

      <Reveal className="work__more">
        <h3>More projects</h3>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>
              {filter === c && <motion.span layoutId="filter-pill" className="filters__pill" />}
              <span>{c}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {rest.map((p) => (
            <motion.button
              layout
              key={p.id}
              className="card"
              onClick={() => setActive(p)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCover p={p} />
              <div className="card__body">
                <div className="card__meta">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </div>
                <h4>{p.title}</h4>
                <p>{p.tagline}</p>
                <span className="card__more">
                  Read the analysis <FiArrowUpRight />
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {createPortal(<AnimatePresence>{active && <ProjectModal p={active} onClose={() => setActive(null)} />}</AnimatePresence>, document.body)}
    </section>
  );
};

export default Work;
