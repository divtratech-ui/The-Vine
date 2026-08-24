import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Github,
  Linkedin,
  ArrowRight,
  ChevronDown,
  Code2,
  Bot,
  Wrench,
  Globe,
  Cpu,
  Cog,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { SiCplusplus, SiPython, SiJavascript, SiTypescript, SiGithub } from "react-icons/si";
import forestBg from "@/assets/forest-bg.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const ABOUT_TEXT =
  "Developer working with Python and JavaScript. I build projects that combine problem-solving and creativity, including web apps, automation tools, and AI-based systems. I enjoy learning by building and continuously improving my skills through real projects.";

type Project = {
  title: string;
  description: string;
  githubUrl: string;
  previewUrl?: string; // Live website link
  imageUrl?: string;    // Custom image for python workflows
  gradient: string;
  isWeb: boolean;       // Determines if we display an iframe preview or an image
};

const PROJECTS: Project[] = [
  {
    title: "Automation Toolkit",
    description:
      "A Python suite that automates repetitive workflows — scraping, file processing, and scheduled reports.",
    githubUrl: "https://github.com/divtratech-ui/Excel-to-word-to-pdf",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600", // Replace with your provided asset path
    gradient: "from-emerald-900/70 via-emerald-700/40 to-black/60",
    isWeb: false,
  },
  {
    title: "Automation Toolkit 2.0",
    description:
      "A Python automation tool for sending personalized emails with PDF attachments from Excel data, with logging and delivery management.",
    githubUrl: "https://github.com/divtratech-ui/Mass-email-sender",
    imageUrl: "https://images.unsplash.com/photo-1722080826167-4ea87368cbc5?q=80&w=700", // Replace with your provided asset path
    gradient: "from-emerald-900/70 via-emerald-700/40 to-black/60",
    isWeb: false,
  },
  {
    title: "Modern Japanese Dictionary",
    description:
      "Jisho Explorer is a modern Japanese learning platform built to simplify vocabulary discovery. It combines a clean UI with powerful search and exploration features, creating a smoother experience for students and enthusiasts looking to understand Japanese words and meanings.",
    githubUrl: "https://github.com/divtratech-ui/modja",
    previewUrl: "https://modja.vercel.app", // Replace with your actual deployed website link
    gradient: "from-teal-900/70 via-emerald-600/40 to-black/60",
    isWeb: true,
  },
  {
    title: "Multi Search Extension",
    description:
      "Multi Search Extension is a modern browser productivity tool that transforms the way users search the web. By enabling simultaneous searches across multiple websites within a unified interface, it accelerates research, improves workflow efficiency, and provides a more organized browsing experience through an intuitive, responsive design.",
    githubUrl: "https://github.com/divtratech-ui/multi-search-extension",
    previewUrl: "https://multi-search-extension.vercel.app", // Replace with your actual deployed website link
    gradient: "from-teal-900/70 via-emerald-600/40 to-black/60",
    isWeb: true,
  },
  {
    title: "IoT LED Control Dashboard",
    description:
      "LED24 is a modern web-based LED control platform designed to provide users with a simple and convenient way to manage their LED lighting systems. With a clean and intuitive interface, the platform is built to make lighting control accessible from the web.",
    githubUrl: "https://github.com/divtratech-ui/IoT-LED-Control",
    previewUrl: "https://led24.vercel.app", // Replace with your actual deployed website link
    gradient: "from-teal-900/70 via-emerald-600/40 to-black/60",
    isWeb: true,
  },
];

type Skill = {
  name: string;
  value: number;
  color: string;
};
const SKILLS: Skill[] = [
  { name: "JavaScript", value: 30, color: "#16a34a" },
  { name: "Python", value: 25, color: "#22c55e" },
  { name: "TypeScript", value: 20, color: "#4ade80" },
  { name: "C++", value: 15, color: "#86efac" },
  { name: "Others", value: 10, color: "#bbf7d0" },
];
const EXPERTISE = [
  { label: "Building interactive web applications", Icon: Globe },
  { label: "Using Python to solve repetitive tasks", Icon: Cog },
  { label: "Exploring generative AI workflows", Icon: Bot },
  { label: "Connecting hardware with software", Icon: Cpu },
  { label: "Crafting stylish digital experiences", Icon: Sparkles },
];

function useTypewriter(text: string, speed = 28, startDelay = 900) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setOut(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, startDelay]);
  return { out, done };
}

function useIntersectionObserver(options: IntersectionObserverInit = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [ref, setRef] = useState<HTMLElement | null>(null);
  const observerOptions = useMemo(
    () => ({
      root: options.root ?? null,
      rootMargin: options.rootMargin ?? "0px",
      threshold: options.threshold ?? 0.1,
    }),
    [options.root, options.rootMargin, options.threshold],
  );

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(([entry]) => {
      // This sets it to true when in view, and resets to false when scrolled away
      setIsIntersecting(entry.isIntersecting);
    }, observerOptions);

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, observerOptions]);

  return [setRef, isIntersecting] as const;
}

function Index() {
  const { out, done } = useTypewriter(ABOUT_TEXT);
  const [projectsRef, projectsInView] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <main className="w-full bg-black text-foreground">
      {/* HERO */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <img
          src={forestBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/80" />

        <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12">
          {/* Title */}
          <div className="flex justify-center md:justify-start">
            <h1
              className="font-script select-none text-white leading-none animate-float-vine"
              style={{
                fontFamily: "'Astloch', cursive",
                fontSize: "clamp(6rem, 14vw, 12rem)",
                textShadow: "0 4px 30px rgba(0,0,0,0.6)",
              }}
            >
              <span className="block">The</span>
              <span className="block pl-8 md:pl-14">Vine</span>
            </h1>
          </div>

          {/* About */}
          <div className="relative border-l border-white/20 pl-6 md:pl-10 animate-fade-up">
            <h2
              className="mb-5 text-2xl font-bold tracking-wide md:text-3xl"
              style={{ color: "var(--vine)" }}
            >
              About Me
            </h2>
            <p
              className="min-h-[10rem] text-lg leading-relaxed text-white/90 md:text-xl"
              style={{
                fontFamily: "'Updock', cursive",
                fontSize: "clamp(2rem, 2.5vw, 7.25rem)",
              }}
              aria-label={ABOUT_TEXT}
            >
              {out}
              <span
                aria-hidden="true"
                className={`ml-0.5 inline-block w-[2px] translate-y-1 self-end ${done ? "opacity-0" : "animate-pulse"
                  }`}
                style={{
                  height: "1.1em",
                  backgroundColor: "var(--vine)",
                  verticalAlign: "text-bottom",
                }}
              />
            </p>

            <div className="mt-8 flex items-center gap-5">
              <a
                href="https://github.com/divtratech-ui"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-white/85 transition-transform hover:scale-110 hover:text-white"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/divine-idowu-8ba762420/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/85 transition-transform hover:scale-110 hover:text-white"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#skills"
          aria-label="Scroll to skills"
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
        >
          <ChevronDown className="h-8 w-8 animate-bounce" />
        </a>
      </section>

      {/* SKILLS */}
      <SkillsSection />

      {/* PROJECTS */}
      <section
        id="projects"
        ref={projectsRef}
        className={`relative border-t border-white/10 px-6 py-20 md:px-12 scroll-morph-element ${projectsInView ? "is-visible" : ""
          }`}
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-3xl font-bold text-white md:text-4xl">
            Made Projects
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {PROJECTS.map(({ title, description, githubUrl, previewUrl, imageUrl, gradient, isWeb }) => (
              <article
                key={title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-2xl hover:shadow-emerald-900/30"
              >
                {/* Top Media Container */}
                <div className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${gradient} overflow-hidden`}>
                  {isWeb && previewUrl ? (
                    /* Live Iframe Web Preview */
                    <div className="absolute inset-0 h-full w-full opacity-40 transition-opacity duration-300 group-hover:opacity-70 pointer-events-none">
                      <iframe
                        src={previewUrl}
                        title={`${title} preview`}
                        className="h-[133.33%] w-[133.33%] origin-top-left scale-[0.75] border-0 select-none"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    /* Python Project Custom Image Asset */
                    imageUrl && (
                      <img
                        src={imageUrl}
                        alt={`${title} snapshot`}
                        className="absolute inset-0 h-full w-full object-cover opacity-40 transition-all duration-500 group-hover:scale-105 group-hover:opacity-60"
                      />
                    )
                  )}

                  {/* Fallback Overlay Icon */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
                </div>

                {/* Details & Actions */}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest" style={{ color: "var(--vine)" }}>
                    <Code2 className="h-3.5 w-3.5" />
                    {isWeb ? "Web Application" : "Python Automation"}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="font-serif-italic text-white/75 leading-relaxed">
                    {description}
                  </p>

                  {/* Action Links Tray */}
                  <div className="mt-auto flex items-center gap-4 pt-2">
                    {/* GitHub remains for all */}
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-white"
                    >
                      <SiGithub className="h-4 w-4" />
                      Repository
                    </a>

                    {/* Web Direct Redirect Redirect Button */}
                    {isWeb && previewUrl && (
                      <a
                        href={previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-white"
                        style={{ color: "var(--vine)" }}
                      >
                        Visit Site
                        <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="mx-auto mt-20 flex max-w-6xl flex-col gap-4 border-t border-white/5 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          {/* Contact Details */}
          <div className="flex flex-col gap-1 text-left sm:flex-row sm:gap-6">
            <span className="font-semibold text-white/70">Contact Us:</span>
            <a
              className="transition-colors hover:text-white"
            >
              divtratech@gmail.com
            </a>
            <span className="hidden text-white/20 sm:inline">|</span>
            <a
              className="transition-colors hover:text-white"
            >
              +234 708 356 0062
            </a>
          </div>

          {/* Signature */}
          <div className="text-left sm:text-right">
            Made by <span className="font-script ml-1 text-lg" style={{ color: "var(--vine)" }}>The Vine</span>
          </div>
        </footer>
      </section>
    </main>
  );
}

const CIRCUMFERENCE = 2 * Math.PI * 80;
function SkillsSection() {
  const [scrollRef, inView] = useIntersectionObserver({ threshold: 0.15 });

  let cumulative = 0;
  const segments = SKILLS.map((s) => {
    const arc = (s.value / 100) * CIRCUMFERENCE;
    const offset = (cumulative / 100) * 360;
    cumulative += s.value;
    return { ...s, arc, offset };
  });
  const radius = 170;

  return (
    <section
      id="skills"
      ref={scrollRef}
      className={`relative overflow-x-clip border-t border-white/10 bg-black px-6 py-24 md:px-12 scroll-morph-element ${inView ? "is-visible" : ""
        }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        {/* Donut chart */}
        <div className="relative mx-auto flex size-[min(380px,calc(100vw-3rem))] items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full -rotate-90 drop-shadow-[0_0_30px_rgba(34,197,94,0.25)]"
          >
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="28"
            />
            {/* Only render paths when section is in viewport to restart animation */}
            {inView && segments.map((s, i) => (
              <circle
                key={s.name}
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke={s.color}
                strokeWidth="28"
                strokeLinecap="butt"
                strokeDasharray={`0 ${CIRCUMFERENCE}`}
                transform={`rotate(${s.offset} 100 100)`}
                style={
                  {
                    animation: `donut-morph 1.4s cubic-bezier(0.65,0,0.35,1) forwards`,
                    animationDelay: `${0.1 + i * 0.15}s`,
                    ["--arc" as string]: `${s.arc}`,
                    ["--rest" as string]: `${CIRCUMFERENCE - s.arc}`,
                  } as React.CSSProperties
                }
              />
            ))}
          </svg>

          {/* Center label */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className="font-script text-5xl leading-none"
              style={{ color: "var(--vine)" }}
            >
              Skills
            </span>
            <span className="mt-2 text-xs uppercase tracking-[0.3em] text-white/60">
              &amp; Stack
            </span>
          </div>

          {/* Corner floating language badges */}
          <SkillBadge
            icon={<SiCplusplus className="h-5 w-5 text-[#00599C]" />}
            className={`-left-8 top-12 ${inView ? 'animate-float' : ''}`}
            variant="hex"
          />
          <SkillBadge
            icon={<SiPython className="h-5 w-5 text-[#3776AB]" />}
            className={`bottom-4 right-1 ${inView ? 'animate-float' : ''}`}
            delay="0.5s"
          />
          <SkillBadge
            icon={<SiJavascript className="h-5 w-5 text-[#F7DF1E] bg-black/50 rounded-sm" />}
            className={`right-0 top-9 ${inView ? 'animate-float' : ''}`}
            delay="1s"
          />
          <SkillBadge
            icon={<SiTypescript className="h-5 w-5 text-[#3178C6]" />}
            className={`bottom-2 left-4 ${inView ? 'animate-float' : ''}`}
            delay="1.5s"
          />

          <div className="absolute right-[67%] top-0 text-sm text-white/80 animate-float sm:text-base">Others</div>
        </div>

        {/* Expertise loading circle */}
        <div className="relative mx-auto size-[min(380px,calc(100vw-3rem))]">
          <div className="absolute inset-6 rounded-full border border-white/5" />
          <div className="absolute inset-16 rounded-full border border-white/5" />
          <div
            className="absolute inset-0"
            style={{ animation: inView ? "spin-slow 28s linear infinite" : "none" }}
          >
            {EXPERTISE.map((e, i) => {
              const angle = (360 / EXPERTISE.length) * i - 90;
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              return (
                <div
                  key={e.label}
                  className="absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2"
                  style={{ transform: `translate(${x - 80}px, ${y - 40}px)` }}
                >
                  <div
                    className="flex flex-col items-center text-center"
                    style={{ animation: inView ? "spin-slow-reverse 28s linear infinite" : "none" }}
                  >
                    <e.Icon
                      className="mb-2 h-8 w-8 text-white/85"
                      strokeWidth={1.4}
                    />
                    <p
                      className="font-serif-italic text-sm leading-snug text-white/90"
                      style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}
                    >
                      {e.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Center pulse */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              className="h-16 w-16 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(34,197,94,0.35), transparent 70%)",
                animation: inView ? "pulse-glow 2.4s ease-in-out infinite" : "none",
              }}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3">
        {SKILLS.map((s) => (
          <div key={s.name} className="flex items-center gap-2 text-sm text-white/80">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ backgroundColor: s.color }}
            />
            {s.name} <span className="text-white/50">{s.value}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}

interface SkillBadgeProps {
  icon: React.ReactNode;
  className?: string;
  variant?: "square" | "hex";
  delay?: string;
}

function SkillBadge({
  icon,
  className,
  variant = "square",
  delay = "0s",
}: SkillBadgeProps) {
  const base =
    "absolute flex h-11 w-11 items-center justify-center text-xs font-bold text-white/90 backdrop-blur-sm bg-black/20 rounded-xl";

  if (variant === "hex") {
    return (
      <div
        className={`${base} !bg-transparent ${className ?? ""}`}
        style={{ animationDelay: delay }}
      >
        <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full drop-shadow-md">
          <polygon
            points="20,2 37,11 37,29 20,38 3,29 3,11"
            fill="rgba(0,0,0,0.3)"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
        <div className="relative z-10">{icon}</div>
      </div>
    );
  }

  return (
    <div
      className={`${base} border border-white/20 shadow-lg ${className ?? ""}`}
      style={{ animationDelay: delay }}
    >
      {icon}
    </div>
  );
}
