import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

export type Brand = "github" | "linkedin" | "x" | "instagram" | "gmail";

const icons = {
  github: <FaGithub />,
  linkedin: <FaLinkedinIn />,
  x: <FaXTwitter />,
  instagram: <FaInstagram />,
  gmail: <SiGmail />,
};

/** A brand-coloured logo tile (LinkedIn blue, Instagram gradient, and so on). */
const BrandLogo = ({ brand, size = 36 }: { brand: Brand; size?: number }) => (
  <span className={`brand-logo brand-logo--${brand}`} style={{ width: size, height: size, fontSize: size * 0.56 }} aria-hidden>
    {icons[brand]}
  </span>
);

export default BrandLogo;

export const socials: { brand: Brand; label: string; href: string }[] = [
  { brand: "github", label: "GitHub", href: "https://github.com/Deepak-k21" },
  { brand: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/deepak-k-e/" },
  { brand: "x", label: "X (Twitter)", href: "https://x.com/Deepak132157721" },
  { brand: "instagram", label: "Instagram", href: "https://www.instagram.com/_d_e_e_p_a_k_2005?igsh=Z2Nlemt3bXZucDM1" },
];
