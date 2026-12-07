import "./styles/About.css";

const facts = [
  ["Role", "Head of Software, Voltex"],
  ["Focus", "Full stack · AI/ML · 3D web"],
  ["Studying", "Artificial Intelligence & ML"],
  ["Ships with", "React, Python, Three.js"],
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm Deepak, an AI and full-stack developer who loves the hard, visible
          parts of software. I lead software at Voltex, build client sites that
          go live and stay live, and create things like a 3D farm you can walk
          through and a register health workers fill in by voice.
        </p>
        <dl className="about-facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default About;
