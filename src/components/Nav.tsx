import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a href="#top" className="nav__brand" aria-label="Deepak K, back to top">
        <img src="/images/profile.jpg" alt="" width={40} height={40} />
        <span>Deepak K</span>
      </a>
      <nav className="nav__links" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn btn--small btn--light nav__cta" href="/Deepak_Resume.pdf" target="_blank" rel="noreferrer">
        Résumé
      </a>
      <button className="nav__toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <HiX /> : <HiOutlineMenuAlt4 />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav__sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            aria-label="Mobile"
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="/Deepak_Resume.pdf" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              Résumé ↗
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Nav;
