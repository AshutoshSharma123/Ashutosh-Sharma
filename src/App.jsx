import { useEffect, useRef, useState } from "react";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import TechSection from "./components/TechSection";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/aashu3380",
    className: "hover:text-pink-500 transition-colors",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ashutosh-sharma-879a21220/",
    className: "hover:text-blue-500 transition-colors",
  },
  {
    label: "GitHub",
    href: "https://github.com/AshutoshSharma123",
    className: "hover:text-gray-700 transition-colors",
  },
];

const projects = [

  {
    title: "Ngo webpage"
    ,
    description: "A fullstack website for NGO using React, Tailwind CSS, Node.js, Express, and MongoDB, featuring user authentication and dynamic content management.",
    tags: [
      { label: "React", tone: "blue" },

      { label: "Node.js", tone: "yellow" },
      { label: "Express", tone: "purple" },
      { label: "MongoDB", tone: "red" },
    ],
    image: "/assets/assets/P6.png",
    href: "https://ngo-wep-page-client.vercel.app/"
  },


  {
    title: "My Shop",
    description:
      "My Shop is a modern, responsive e-commerce frontend built with React, Tailwind CSS, and Axios API, and deploys seamlessly on Vercel for blazing fast performance",
    tags: [
      { label: "ReactJs", tone: "blue" },
      { label: "TailwindCSS", tone: "purple" },
      { label: "Axios API", tone: "green" },
      { label: "Web App", tone: "purple" },
      { label: "Json-server", tone: "blue" },
    ],
    image: "/assets/assets/P5.png",
    href: "https://my-shop-orym.vercel.app/",
  },
  {
    title: "Github Searcher",
    description:
      "A Github profile searcher web app using API and async JavaScript.",
    tags: [
      { label: "JavaScript", tone: "blue" },
      { label: "API", tone: "green" },
      { label: "Web App", tone: "purple" },
    ],
    image: "/assets/assets/P1.png",
    href: "https://ashutoshsharma123.github.io/FULL-STACK-WEB-DEVLOPNENT/Projects/Github_searcher/index.html",
  },
  {
    title: "My Portfolio",
    description:
      "Portfolio website using HTML, CSS, JS and Tailwind CSS, leveraging Flexbox with prompt engineering.",
    tags: [
      { label: "HTML", tone: "yellow" },
      { label: "CSS", tone: "pink" },
      { label: "Tailwind", tone: "blue" },
    ],
    image: "/assets/assets/P2.png",
    href: "#home",
    internal: true,
  },
  {
    title: "Recipe Website (FoodHub)",
    description:
      "Responsive recipe management app with React, TailwindCSS, Context API, React Hook Form, and Axios interceptors.",
    tags: [
      { label: "React", tone: "blue" },
      { label: "Tailwind", tone: "green" },
      { label: "Axios", tone: "purple" },
    ],
    image: "/assets/assets/P3.png",
    href: "https://ashutoshsharma123.github.io/FoodHub/",
  },
  {
    title: "Heart Disease Predictor",
    description:
      "Web app built with React, Vite, TailwindCSS & ML algorithms to predict heart disease likelihood with a user-friendly interface.",
    tags: [
      { label: "Flask", tone: "red" },
      { label: "ML", tone: "pink" },
      { label: "Tailwind", tone: "yellow" },
      { label: "Python", tone: "yellow" },
    ],
    image: "/assets/assets/P4.png",
    href: "https://heart-prediction-web.onrender.com/",
  },
];

function getCurrentTime() {
  const dt = new Date();
  const hours = dt.getHours() % 12 || 12;
  const minutes = String(dt.getMinutes()).padStart(2, "0");
  return `[${hours}:${minutes} ${dt.getHours() >= 12 ? "PM" : "AM"}]`;
}

function getCurrentDate() {
  const dt = new Date();
  return `${dt.getDate()}|${dt.getMonth()}|${dt.getFullYear()}`;
}

export default function App() {
  const [time, setTime] = useState(getCurrentTime);
  const [date, setDate] = useState(getCurrentDate);
  const [expandedProject, setExpandedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(getCurrentTime());
      setDate(getCurrentDate());
    }, 30000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (!supportsFinePointer || prefersReducedMotion || !cursorRef.current) {
      return undefined;
    }

    const cursor = cursorRef.current;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add("is-visible");
    };

    const handleLeave = () => {
      cursor.classList.remove("is-visible");
    };

    rafId = window.requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    let rafId = 0;
    let lenisInstance;

    const loadLenis = async () => {
      try {
        const { default: Lenis } = await import("https://esm.sh/lenis@1.3.11");
        lenisInstance = new Lenis({
          duration: 1,
          smoothWheel: true,
          wheelMultiplier: 0.9,
        });

        const animate = (time) => {
          lenisInstance?.raf(time);
          rafId = window.requestAnimationFrame(animate);
        };

        rafId = window.requestAnimationFrame(animate);
      } catch {
        // Native scrolling remains available if Lenis fails to load.
      }
    };

    loadLenis();

    return () => {
      window.cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <main className="portfolio-shell w-full py-4 font-mono justify-center min-h-screen">
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
        <span className="custom-cursor-dot" />
      </div>

      <Navbar navItems={navItems} menuOpen={menuOpen} setMenuOpen={setMenuOpen} onNavigate={scrollToSection} />
      <HeroSection time={time} />
      <AboutSection />
      <TechSection />
      <ProjectsSection
        projects={projects}
        expandedProject={expandedProject}
        setExpandedProject={setExpandedProject}
        onNavigate={scrollToSection}
        getTagClassName={getTagClassName}
      />
      <Footer socialLinks={socialLinks} time={time} date={date} getSocialIcon={getSocialIcon} />
    </main>
  );
}

function getTagClassName(tone) {
  const toneClasses = {
    blue: "bg-blue-100 text-blue-800",
    purple: "bg-purple-100 text-purple-800",
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800",
    pink: "bg-pink-100 text-pink-800",
    red: "bg-red-100 text-red-800",
  };

  return toneClasses[tone] ?? toneClasses.blue;
}

function getSocialIcon(label) {
  const icons = {
    Instagram: "fa-instagram",
    LinkedIn: "fa-linkedin",
    GitHub: "fa-github",
  };

  return icons[label] ?? "fa-link";
}
