const items = ["React", "TypeScript", "Three.js", "Next.js", "Node.js", "Python", "FastAPI", "PyTorch", "Claude API", "MongoDB", "PostgreSQL", "Cloudflare", "Tailwind", "Motion", "Docker"];

const Marquee = () => (
  <div className="marquee" aria-label="Tools I use">
    <div className="marquee__track">
      {[...items, ...items].map((t, i) => (
        <span key={i} aria-hidden={i >= items.length}>
          {t} <i>✦</i>
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
