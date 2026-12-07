import { useEffect } from "react";
import { motion } from "motion/react";
import { HiX } from "react-icons/hi";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Project } from "../data/projects";
import ProjectCover from "./ProjectCover";

const ProjectModal = ({ p, onClose }: { p: Project; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("lock");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lock");
    };
  }, [onClose]);
  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.article
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`m-${p.id}`}
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button className="modal__close" onClick={onClose} aria-label="Close" autoFocus>
          <HiX />
        </button>
        <ProjectCover p={p} large />
        <div className="modal__body">
          <p className="eyebrow">
            {p.category} · {p.year}
          </p>
          <h3 id={`m-${p.id}`}>{p.title}</h3>
          <p className="modal__tagline">{p.tagline}</p>
          <div className="modal__cols">
            <section>
              <h4>The problem</h4>
              <p>{p.problem}</p>
              <h4>What I built</h4>
              <p>{p.built}</p>
            </section>
            <section>
              <h4>Highlights</h4>
              <ul>
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <h4>Why it matters</h4>
              <p>{p.takeaway}</p>
              <div className="tags">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </section>
          </div>
          <div className="modal__actions">
            {p.live && (
              <a className="btn btn--primary" href={p.live} target="_blank" rel="noreferrer">
                Visit live site <FiArrowUpRight />
              </a>
            )}
            {p.repo && (
              <a className="btn btn--ghost" href={p.repo} target="_blank" rel="noreferrer">
                <FiGithub /> Source
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export default ProjectModal;
