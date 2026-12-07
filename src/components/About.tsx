import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Reveal from "./Reveal";

const facts = [
  ["Role", "Head of Software, Voltex"],
  ["Focus", "Full stack · AI/ML · 3D web"],
  ["Studying", "Artificial Intelligence & ML"],
  ["Ships with", "React, Python, Three.js"],
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });
  return (
    <section className="section about" id="about">
      <Reveal className="about__photo-wrap">
        <motion.div
          ref={ref}
          className="about__photo"
          style={{ rotateX: rx, rotateY: ry }}
          onPointerMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <img src="/images/profile.jpg" alt="Deepak K" width={300} height={370} loading="lazy" />
          <span className="about__badge">Real me ✦</span>
        </motion.div>
      </Reveal>
      <div className="about__copy">
        <Reveal>
          <p className="eyebrow">About me</p>
          <h2 className="section__title">
            Developer by trade,
            <br />
            <span className="grad">builder</span> by habit.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="about__text">
            I'm Deepak, an AI and full-stack developer who likes the hard, visible parts of software. I lead software at Voltex, build
            client sites that go live and stay live, and spend my evenings on things like a farm you can walk through in 3D or a register
            that health workers fill in by voice.
          </p>
          <p className="about__text">
            My sweet spot is where design, data and engineering meet: React front ends with real motion, Python services with tests and
            CI, and AI features that are safe to put in front of users.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
