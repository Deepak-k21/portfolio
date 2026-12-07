import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import Reveal from "./Reveal";

const socials = [
  { href: "https://github.com/Deepak-k21", label: "GitHub", icon: <FiGithub /> },
  { href: "https://www.linkedin.com/in/deepak-k-e/", label: "LinkedIn", icon: <FiLinkedin /> },
  { href: "https://x.com/Deepak132157721", label: "X", icon: <FaXTwitter /> },
  { href: "https://www.instagram.com/_d_e_e_p_a_k_2005", label: "Instagram", icon: <FiInstagram /> },
];

const Contact = () => (
  <section className="section contact" id="contact">
    <Reveal className="contact__card">
      <p className="eyebrow">Contact</p>
      <h2 className="contact__title">
        Got an idea?
        <br />
        <span className="grad">Let's build it.</span>
      </h2>
      <p className="section__lede">Freelance projects, full-time roles or just a good conversation about 3D and AI. My inbox is open.</p>
      <div className="contact__actions">
        <a className="btn btn--primary btn--big" href="mailto:deepak.k.aiml.2023@snsct.org">
          <FiMail /> deepak.k.aiml.2023@snsct.org
        </a>
        <a className="btn btn--ghost btn--big" href="tel:+918122766882">
          <FiPhone /> +91 81227 66882
        </a>
      </div>
      <div className="contact__socials">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
            {s.icon} {s.label} <FiArrowUpRight />
          </a>
        ))}
      </div>
    </Reveal>
    <footer className="footer">
      <span>© {new Date().getFullYear()} Deepak K. Designed and built by me.</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  </section>
);

export default Contact;
