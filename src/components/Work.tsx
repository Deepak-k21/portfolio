import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              name: "AgriVerse",
              category: "3D Farm Equipment Marketplace",
              tools: "Three.js, procedural 3D world, cart and checkout, Vercel",
              image: "/images/agriverse.webp",
              link: "https://agricultureworldin4d.vercel.app/",
            },
            {
              name: "Jai Home Needs",
              category: "Quick-Commerce Storefront",
              tools: "React, Motion, Tamil search, live order tracking, shop admin",
              image: "/images/jai-home-needs.webp",
              link: "https://github.com/Deepak-k21/Jai_Home_Needs",
            },
            {
              name: "Bolo Register",
              category: "Voice-First Health Register",
              tools: "Next.js, TypeScript, Web Speech API, 8 Indian languages",
              image: "/images/bolo-register.webp",
              link: "https://github.com/Deepak-k21/Bolo_Register",
            },
            {
              name: "Railway Pantry",
              category: "Pantry Ordering & Stock App",
              tools: "React, Express, PostgreSQL, Razorpay, QR scanning",
              image: "/images/railway-pantry.webp",
              link: "https://github.com/Deepak-k21/railway_pantry",
            },
            {
              name: "QR Medic",
              category: "Emergency Medical QR System",
              tools: "React, React Three Fiber, Framer Motion, Recharts",
              image: "/images/qr-medic.webp",
              link: "https://github.com/Deepak-k21/QR_Medic",
            },
            {
              name: "APJ Certification",
              category: "Client Project · Training Platform",
              tools: "Next.js, Cloudflare D1, Drizzle, shadcn/ui",
              image: "/images/apj-certification.webp",
              link: "https://github.com/Deepak-k21/apj_certification",
            },
            {
              name: "Vanmoh Life",
              category: "Client Project · Finance Portal",
              tools: "HTML, CSS, JavaScript, member portal, mobile layout",
              image: "/images/vanmoh-life.webp",
              link: "https://github.com/Deepak-k21/vanmoh_life",
            },
            {
              name: "Article Summarizer",
              category: "AI Project",
              tools: "Python, FastAPI, Claude API, SSRF-safe URL fetching",
              image: "/images/article-summarizer.webp",
              link: "https://github.com/Deepak-k21/SUMMARIZE-ARTICLE",
            },
            {
              name: "Speech-to-Text",
              category: "AI Project",
              tools: "Python, Whisper, wav2vec2, Gradio, subtitle export",
              image: "/images/speech-to-text.webp",
              link: "https://github.com/Deepak-k21/SPEECH-TO-TEXT",
            },
            {
              name: "LSTM Text Generator",
              category: "AI Project",
              tools: "PyTorch, FastAPI, Docker, GitHub Actions CI",
              image: "/images/lstm-text-generator.webp",
              link: "https://github.com/Deepak-k21/LSMT-TEXT-GENERATOR",
            },
            {
              name: "Customer Segmentation",
              category: "ML Project",
              tools: "scikit-learn K-Means, FastAPI, React, MongoDB",
              image: "/images/customer-segmentation.webp",
              link: "https://github.com/Deepak-k21/Customer_Segmentation_for_Personalization",
            },
            {
              name: "Competitor AI",
              category: "AI Project",
              tools: "Python, FastAPI, AI agent, PDF strategy reports",
              image: "/images/competitor-ai.webp",
              link: "https://github.com/Deepak-k21/competitor_ai",
            },
            {
              name: "Arul Associates",
              category: "Client-Based Live Project",
              tools: "React, Node.js, MongoDB, WhatsApp API",
              image: "/images/arulassociates.png",
              link: "https://www.arulassociates.com/",
            },
            {
              name: "Gladz Music",
              category: "Client-Based Live Project",
              tools: "React, Node.js, Audio API",
              image: "/images/gladzmusic.png",
              link: "https://www.gladzmusic.com/",
            },
            {
              name: "Club Italia",
              category: "Client-Based Live Project",
              tools: "React, GSAP, CSS Animations",
              image: "/images/clubitalia.png",
              link: "https://www.theclubitalia.com/",
            },
            {
              name: "SVS Construction",
              category: "Client-Based Live Project",
              tools: "React, Vercel, WhatsApp Integration",
              image: "/images/svsconstruction.png",
              link: "https://svs-construction-portfolio.vercel.app/",
            },
            {
              name: "VOLTEX Innovation Hub",
              category: "Client-Based Live Project",
              tools: "React, Video Crossfade, Modern UI",
              image: "/images/voltexsolution.png",
              link: "https://www.voltexsolution.com/",
            },
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
