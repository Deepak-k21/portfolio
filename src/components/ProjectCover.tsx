import { Project } from "../data/projects";

/** Screenshot in a browser frame, or a generated cover when there is no screenshot. */
const ProjectCover = ({ p, large = false }: { p: Project; large?: boolean }) => (
  <div className={`cover ${large ? "cover--large" : ""}`} style={{ ["--a" as string]: p.accent[0], ["--b" as string]: p.accent[1] }}>
    <div className="cover__bar" aria-hidden>
      <i />
      <i />
      <i />
      <span>{p.live ? p.live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : `github.com/Deepak-k21`}</span>
    </div>
    {p.image ? (
      <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" width={1200} height={750} />
    ) : (
      <div className="cover__art" aria-hidden>
        <strong>{p.title}</strong>
        <code>{p.stack.slice(0, 3).join(" · ")}</code>
      </div>
    )}
  </div>
);

export default ProjectCover;
