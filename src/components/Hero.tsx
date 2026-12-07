import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HiArrowDown } from "react-icons/hi";
import { projects } from "../data/projects";

const AvatarStage = lazy(() => import("./avatar/AvatarStage"));

const roles = ["3D web experiences", "AI-powered products", "full-stack apps", "sites clients love"];

const Hero = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  const live = projects.filter((p) => p.live).length;
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden />
      <div className="hero__grid" aria-hidden />
      <div className="hero__copy">
        <motion.div className="chip" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <span className="chip__dot" /> Open to new projects
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          Hi, I'm <span className="grad">Deepak.</span>
          <br />I build
          <span className="hero__rotator">
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[i]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {roles[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>
        <motion.p className="hero__lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          Full-stack and AI/ML developer, and Head of Software at Voltex. I turn ideas into products people can touch: from a 3D farm
          marketplace to voice-first tools for health workers.
        </motion.p>
        <motion.div className="hero__ctas" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
          <a className="btn btn--primary" href="#work">
            See my work <HiArrowDown />
          </a>
          <a className="btn btn--ghost" href="#contact">
            Let's talk
          </a>
        </motion.div>
        <motion.dl className="hero__stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}>
          <div>
            <dt>{projects.length}</dt>
            <dd>projects shipped</dd>
          </div>
          <div>
            <dt>{live}</dt>
            <dd>live client sites</dd>
          </div>
          <div>
            <dt>3D · AI</dt>
            <dd>web specialist</dd>
          </div>
        </motion.dl>
      </div>
      <div className="hero__avatar">
        <div className="hero__ring" aria-hidden />
        <Suspense fallback={<div className="avatar-stage avatar-stage--loading" />}>
          <AvatarStage />
        </Suspense>
        <motion.div className="hero__bubble" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, type: "spring" }}>
          That's me in 3D. Move your cursor, I'm watching 👀
        </motion.div>
      </div>
      <a href="#work" className="hero__scroll" aria-label="Scroll to work">
        <span />
      </a>
    </section>
  );
};

export default Hero;
