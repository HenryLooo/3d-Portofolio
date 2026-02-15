import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { scrollState } from "../stores/scrollStore";
import { applyScrollVisibility } from "../utils/scrollUtils";
import { services, experiences, projects } from "../constants/constants";

function ContactForm() {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_2m45sf2",
        "template_syyv6k5",
        {
          from_name: form.name,
          to_name: "Henry",
          from_email: form.email,
          to_email: "henry.zhongsan@binus.ac.id",
          message: form.message,
        },
        "wPUvG0ilYuqRKSmVW",
      )
      .then(() => {
        setLoading(false);
        alert("Thank you! I will get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <div className="glass rounded-2xl p-8 pointer-events-auto">
      <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
        Get In Touch
      </p>
      <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors"
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          required
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors"
        />
        <textarea
          rows={4}
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          required
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors resize-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      <div className="mt-6 flex justify-center gap-4">
        <a
          href="https://www.linkedin.com/in/henry-arthur-zhongsan-liu/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
        >
          LinkedIn
        </a>
        <a
          href="https://instagram.com/henryarthurr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
        >
          Instagram
        </a>
        <a
          href="https://github.com/HenryLooo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
        >
          GitHub
        </a>
      </div>

      <p className="text-gray-600 text-xs text-center mt-6">
        &copy; 2026 Henry Liu
      </p>
    </div>
  );
}

const SCROLL_PAGES = 5;

export default function HtmlOverlay({ isMobile }) {
  const scrollRef = useRef();
  const heroRef = useRef();
  const aboutRef = useRef();
  const expRef = useRef();
  const worksRef = useRef();
  const contactRef = useRef();

  const [activeExp, setActiveExp] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  // Native window scroll → scrollState.target
  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollState.target =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initialize on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // rAF loop: read damped offset → update section visibility & active cards
  useEffect(() => {
    let animId;
    let lastExp = 0;
    let lastProj = 0;

    function tick() {
      const offset = scrollState.offset;

      applyScrollVisibility(heroRef, offset, 0.0, 0.18);
      applyScrollVisibility(aboutRef, offset, 0.18, 0.4);
      applyScrollVisibility(expRef, offset, 0.4, 0.6);
      applyScrollVisibility(worksRef, offset, 0.6, 0.8);
      applyScrollVisibility(contactRef, offset, 0.82, 1.0);

      // Active experience card
      const eProg = Math.max(0, Math.min(0.999, (offset - 0.4) / 0.2));
      const eIdx = Math.min(
        experiences.length - 1,
        Math.floor(eProg * experiences.length),
      );
      if (eIdx !== lastExp) {
        setActiveExp(eIdx);
        lastExp = eIdx;
      }

      // Active project card
      const pProg = Math.max(0, Math.min(0.999, (offset - 0.6) / 0.2));
      const pIdx = Math.min(
        projects.length - 1,
        Math.floor(pProg * projects.length),
      );
      if (pIdx !== lastProj) {
        setActiveProject(pIdx);
        lastProj = pIdx;
      }

      animId = requestAnimationFrame(tick);
    }
    tick();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <>
      {/* Spacer creates document scroll height (5 pages) */}
      <div
        style={{ height: `${SCROLL_PAGES * 100}vh`, pointerEvents: "none" }}
      />

      {/* Fixed overlay: stays pinned to viewport while user scrolls the document */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        {/* ── HERO ── */}
        <div
          ref={heroRef}
          className="absolute inset-0 flex items-center"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div
            className={`${isMobile ? "mx-auto text-center px-6" : "ml-[12%]"}`}
            style={{ maxWidth: isMobile ? 340 : 600 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
              Portfolio 2026
            </p>
            <h1
              className={`${isMobile ? "text-4xl" : "text-7xl"} font-bold leading-tight text-white`}
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Henry Liu
              </span>
            </h1>
            <p
              className={`${isMobile ? "text-base" : "text-xl"} text-gray-400 mt-4 max-w-md`}
            >
              Game Programmer · Front End Developer · Artist
            </p>
            <div className="mt-8 flex items-center gap-2 text-gray-500 text-sm animate-bounce">
              <span>Scroll to explore</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* ── ABOUT ── */}
        <div
          ref={aboutRef}
          className="absolute inset-0 flex items-center"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div
            className={`${isMobile ? "mx-auto text-center px-6" : "ml-[15%]"}`}
            style={{ maxWidth: isMobile ? 320 : 450 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
              About Me
            </p>
            <h2
              className={`${isMobile ? "text-2xl" : "text-4xl"} font-bold mb-4 text-white`}
            >
              Overview
            </h2>
            <p
              className={`text-gray-400 leading-relaxed ${isMobile ? "text-sm" : "text-base"}`}
            >
              Hey! I'm Henry — a Computer Science undergraduate from Bina
              Nusantara University focusing on Interactive Multimedia. I build
              games, design interfaces, and create immersive web experiences.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="glass px-4 py-2 rounded-full text-sm text-cyan-300"
                >
                  {s.title}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── EXPERIENCE ── */}
        <div
          ref={expRef}
          className="absolute inset-0"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div
            className={`absolute ${isMobile ? "top-[12%] left-1/2 -translate-x-1/2 text-center" : "top-[18%] left-[8%]"}`}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
              Where I've Been
            </p>
            <h2
              className={`${isMobile ? "text-2xl" : "text-4xl"} font-bold text-white`}
            >
              Experience
            </h2>
          </div>

          <div
            className={`absolute ${isMobile ? "bottom-[15%] left-1/2 -translate-x-1/2 w-[300px]" : "top-1/2 right-[8%] -translate-y-1/2 w-[400px]"}`}
          >
            <div className="relative">
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  className={`transition-all duration-500 ${i === activeExp ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none absolute inset-0"}`}
                >
                  <div className="glass rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={exp.icon}
                        alt={exp.company_name}
                        className="w-10 h-10 rounded-full bg-white p-1"
                      />
                      <div>
                        <h3 className="text-white font-semibold">
                          {exp.title}
                        </h3>
                        <p className="text-cyan-400 text-sm">
                          {exp.company_name} · {exp.date}
                        </p>
                      </div>
                    </div>
                    <ul className="text-gray-400 text-sm space-y-1.5">
                      {exp.points.slice(0, 3).map((p, j) => (
                        <li key={j}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {experiences.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveExp(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer hover:scale-125 ${i === activeExp ? "bg-cyan-400" : "bg-white/20 hover:bg-white/40"}`}
                  aria-label={`View experience ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── WORKS CAROUSEL ── */}
        <div
          ref={worksRef}
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div className="text-center mb-8">
            <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
              My Work
            </p>
            <h2
              className={`${isMobile ? "text-2xl" : "text-4xl"} font-bold text-white`}
            >
              Projects
            </h2>
          </div>

          <div className="relative" style={{ width: isMobile ? 320 : 480 }}>
            {projects.map((project, i) => (
              <div
                key={project.name}
                className={`transition-all duration-500 ${i === activeProject ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none absolute inset-0"}`}
              >
                <div
                  className="glass rounded-xl overflow-hidden cursor-pointer hover:border-cyan-400/30 border border-transparent transition-colors pointer-events-auto"
                  onClick={() =>
                    window.open(project.source_code_link, "_blank")
                  }
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-white font-bold text-lg">
                      {project.name}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag.name}
                          className="text-xs text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-center gap-2 mt-5">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveProject(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer hover:scale-125 ${i === activeProject ? "bg-cyan-400" : "bg-white/20 hover:bg-white/40"}`}
                  aria-label={`View project ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── CONTACT ── */}
        <div
          ref={contactRef}
          className="absolute inset-0 flex items-center"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div
            className={`${isMobile ? "mx-auto px-4" : "ml-[20%]"}`}
            style={{ width: isMobile ? 320 : 420 }}
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
