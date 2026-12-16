"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  GitBranch,
  GraduationCap,
  Mail,
  Phone,
} from "lucide-react";
import TiltCard from "@/components/TiltCard";
import { cvData } from "@/data/cv";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const ids = ["home", "about", "experience", "projects", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    let isScrolling = false;
    const smoothScrollTo = (targetY: number, duration = 900) => {
      const startY = window.scrollY;
      const diff = targetY - startY;
      let startTime: number | null = null;
      isScrolling = true;

      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, startY + diff * easeInOutCubic(progress));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setTimeout(() => {
            isScrolling = false;
          }, 120);
        }
      };
      requestAnimationFrame(step);
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 10) return;
      e.preventDefault();
      if (isScrolling) return;

      const currentIndex = ids.findIndex((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4;
      });

      const baseIndex = currentIndex === -1 ? 0 : currentIndex;
      const nextIndex =
        e.deltaY > 0
          ? Math.min(baseIndex + 1, ids.length - 1)
          : Math.max(baseIndex - 1, 0);

      if (nextIndex !== baseIndex) {
        const target = document.getElementById(ids[nextIndex]);
        if (target) {
          smoothScrollTo(target.offsetTop, 900);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      observer.disconnect();
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#171514] text-stone-100">
      {/* Right-edge Scroll Dot Pagination */}
      <div className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
        {[
          { id: "home", label: "Home" },
          { id: "about", label: "About" },
          { id: "experience", label: "Experience" },
          { id: "projects", label: "Projects" },
          { id: "skills", label: "Skills" },
          { id: "contact", label: "Contact" },
        ].map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              title={item.label}
              className={`rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 bg-[#e86333] shadow-sm shadow-[#e86333]/60"
                  : "h-1.5 w-1.5 bg-stone-500/70 hover:scale-125 hover:bg-stone-300"
              }`}
            />
          );
        })}
      </div>
      <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-8 lg:py-10">
        {/* FRAMED HERO CARD (Black & Orange) */}
        <section id="home" className="relative flex min-h-screen snap-start flex-col justify-center py-6">
          {/* Floating 3D-style orange cubes & sunglasses emoji */}
          <div className="pointer-events-none absolute -right-3 -top-4 z-20 hidden h-14 w-14 rotate-12 rounded-xl bg-gradient-to-br from-[#f07b4f] to-[#d95326] shadow-xl shadow-black/40 sm:block" />
          <motion.div
            animate={{
              y: [0, -12, 0],
              x: [0, 4, 0],
              rotate: [-6, 6, -6],
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-5 top-28 z-20 hidden h-14 w-14 items-center justify-center rounded-full shadow-2xl shadow-black/70 sm:flex"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, #f5f5f4 0%, #a8a29e 55%, #44403c 100%)",
            }}
          >
            {/* 3D Sunglasses & Smile */}
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                <div className="h-3.5 w-4.5 rounded-b-md rounded-t-sm bg-gradient-to-b from-zinc-700 to-black shadow-inner ring-1 ring-white/15" />
                <div className="h-[2px] w-1 bg-zinc-900" />
                <div className="h-3.5 w-4.5 rounded-b-md rounded-t-sm bg-gradient-to-b from-zinc-700 to-black shadow-inner ring-1 ring-white/15" />
              </div>
              <div className="mt-1.5 h-1.5 w-4 rounded-b-full border-b-2 border-zinc-900" />
            </div>
          </motion.div>
          <div className="pointer-events-none absolute -bottom-5 left-12 z-20 hidden h-12 w-12 -rotate-12 rounded-xl bg-gradient-to-br from-[#f07b4f] to-[#d95326] shadow-xl shadow-black/40 sm:block" />
          <div className="pointer-events-none absolute -bottom-7 left-32 z-20 hidden h-8 w-8 rotate-45 rounded-lg bg-gradient-to-br from-[#f07b4f] to-[#c2410c] shadow-lg shadow-black/40 sm:block" />

          {/* Gradient Border Wrapper */}
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333] via-[#7c341a] to-stone-900 p-[2px] shadow-2xl shadow-black/60">
            <div className="relative flex min-h-[80vh] flex-col justify-between overflow-hidden rounded-[22px] bg-[#1c1917] p-6 sm:p-10 lg:p-12">
              {/* Top Bar */}
              <header className="flex items-center justify-between">
                <a
                  href="#home"
                  className="text-lg font-bold tracking-tight text-stone-100"
                >
                  MNM<span className="text-[#e86333]">.MINHAJ</span>
                </a>

                <nav className="hidden items-center gap-7 md:flex">
                  {[
                    { id: "home", label: "HOME" },
                    { id: "about", label: "ABOUT" },
                    { id: "projects", label: "WORK" },
                    { id: "experience", label: "EXPERIENCE" },
                    { id: "contact", label: "CONTACT" },
                  ].map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`text-xs font-medium tracking-widest transition-colors ${
                          isActive
                            ? "border-b-2 border-[#e86333] pb-1 text-[#e86333]"
                            : "text-stone-400 hover:text-stone-100"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </header>

              {/* Center Hero Body */}
              <div className="my-auto grid items-center gap-10 py-8 lg:grid-cols-12">
                {/* Left Vertical Social Rail */}
                <div className="hidden flex-col items-center justify-between gap-20 lg:col-span-1 lg:flex">
                  <div className="flex flex-col items-center gap-5 text-stone-400">
                    <a
                      href={cvData.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="transition-colors hover:text-[#e86333]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                    <a
                      href={cvData.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="transition-colors hover:text-[#e86333]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a
                      href={`mailto:${cvData.email}`}
                      aria-label="Email"
                      className="transition-colors hover:text-[#e86333]"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${cvData.phone.replace(/\s+/g, "")}`}
                      aria-label="Phone"
                      className="transition-colors hover:text-[#e86333]"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>

                  <a
                    href="#about"
                    className="-rotate-90 whitespace-nowrap text-[11px] font-medium tracking-widest text-stone-500 hover:text-[#e86333]"
                  >
                    &lt; scroll down
                  </a>
                </div>

                {/* Center-Left Content */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                  className="lg:col-span-6"
                >
                  <div className="flex items-center gap-3 text-sm font-medium text-stone-400">
                    <span className="h-[1px] w-6 bg-stone-500" />
                    <span>Hello</span>
                  </div>

                  <h1 className="mt-4 text-4xl font-light tracking-tight text-white sm:text-6xl">
                    I&apos;m{" "}
                    <span className="font-bold text-white">{cvData.name}</span>
                  </h1>

                  <p className="mt-4 text-base text-stone-300 sm:text-lg">
                    {cvData.role} · {cvData.tagline}
                  </p>

                  <p className="mt-2 text-xs text-stone-400">
                    {cvData.location}
                  </p>

                  <div className="mt-8">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#e86333] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#e86333]/25 transition-all hover:bg-[#d95326]"
                    >
                      Learn more
                    </a>
                  </div>
                </motion.div>

                {/* Right Portrait */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="lg:col-span-5"
                >
                  <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
                    <Image
                      src="/profile.jpg"
                      alt={cvData.name}
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAR */}
        <section className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cvData.stats.map((stat) => (
            <TiltCard key={stat.label} className="p-5 text-center">
              <div className="text-2xl font-bold text-[#e86333] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-stone-400">{stat.label}</div>
            </TiltCard>
          ))}
        </section>

        {/* ABOUT & EDUCATION */}
        <section id="about" className="flex min-h-screen snap-start flex-col justify-center py-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333]/60 via-[#7c341a]/40 to-stone-900 p-[2px] shadow-2xl shadow-black/50">
            <div className="rounded-[22px] bg-[#1c1917] p-6 sm:p-10 lg:p-12">
              <div className="mb-6 flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-[#e86333]" />
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  About &amp; Education
                </h2>
              </div>
              <p className="mb-8 max-w-3xl text-sm leading-relaxed text-stone-400">
                {cvData.summary}
              </p>
              <TiltCard className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {cvData.education.degree}
                    </h3>
                    <p className="text-sm text-[#e86333]">
                      {cvData.education.institution}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-full border border-stone-700 bg-stone-800/70 px-3 py-1 font-mono text-xs text-stone-300">
                    {cvData.education.period}
                  </span>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section id="experience" className="flex min-h-screen snap-start flex-col justify-center py-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333]/60 via-[#7c341a]/40 to-stone-900 p-[2px] shadow-2xl shadow-black/50">
            <div className="rounded-[22px] bg-[#1c1917] p-6 sm:p-10 lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-[#e86333]" />
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Work Experience
                </h2>
              </div>

              <div className="space-y-6">
                {cvData.experience.map((exp) => (
                  <TiltCard key={exp.company} className="p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[#e86333]">
                          {exp.company} · {exp.period}
                        </p>
                      </div>
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800/60 px-3 py-1.5 text-xs font-medium text-stone-300 hover:border-[#e86333] hover:text-white"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        Company GitHub
                      </a>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e86333]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="flex min-h-screen snap-start flex-col justify-center py-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333]/60 via-[#7c341a]/40 to-stone-900 p-[2px] shadow-2xl shadow-black/50">
            <div className="rounded-[22px] bg-[#1c1917] p-6 sm:p-10 lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <Code2 className="h-6 w-6 text-[#e86333]" />
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Featured Projects
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cvData.projects.map((project) => (
                  <TiltCard key={project.title} className="flex flex-col p-6">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <span className="inline-block rounded-full border border-[#e86333]/30 bg-[#e86333]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#f07b4f]">
                          {project.badge}
                        </span>

                        <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                          {project.title}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-stone-700 bg-stone-800/60 px-2 py-0.5 font-mono text-[11px] text-stone-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-4 space-y-2.5">
                          {project.bullets.map((b, idx) => (
                            <li
                              key={idx}
                              className="text-xs leading-relaxed text-stone-400"
                            >
                              • {b}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-800 pt-4">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-700 bg-stone-800/60 px-3 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-[#e86333] hover:text-[#f07b4f]"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section id="skills" className="flex min-h-screen snap-start flex-col justify-center py-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333]/60 via-[#7c341a]/40 to-stone-900 p-[2px] shadow-2xl shadow-black/50">
            <div className="rounded-[22px] bg-[#1c1917] p-6 sm:p-10 lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <Cpu className="h-6 w-6 text-[#e86333]" />
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Technical Skills
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cvData.skills.map((group) => (
                  <TiltCard key={group.category} className="p-5">
                    <h3 className="text-sm font-semibold text-[#e86333]">
                      {group.category}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-stone-700 bg-stone-800/60 px-2.5 py-1 text-xs text-stone-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="py-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333]/60 via-[#7c341a]/40 to-stone-900 p-[2px] shadow-2xl shadow-black/50">
            <div className="rounded-[22px] bg-[#1c1917] p-6 sm:p-10 lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <Award className="h-6 w-6 text-[#e86333]" />
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Certifications
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {cvData.certifications.map((cert) => (
                  <TiltCard key={cert.title} className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-white">{cert.title}</h3>
                        <p className="mt-1 text-xs text-stone-400">{cert.issuer}</p>
                      </div>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-stone-700 bg-stone-800/60 px-3 py-1.5 text-xs text-[#f07b4f] hover:border-[#e86333]"
                      >
                        Certificate
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="flex min-h-screen snap-start flex-col justify-center py-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#e86333]/60 via-[#7c341a]/40 to-stone-900 p-[2px] shadow-2xl shadow-black/50">
            <div className="rounded-[22px] bg-[#1c1917] p-8 text-center sm:p-12">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Let&apos;s Build Something Together
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-stone-400">
                {cvData.availability}. Open to Software Engineering Internships,
                Developer Tools, and AI-assisted full-stack roles.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${cvData.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#e86333] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#e86333]/25 hover:bg-[#d95326]"
                >
                  <Mail className="h-4 w-4" />
                  {cvData.email}
                </a>
                <a
                  href={`tel:${cvData.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-700 bg-stone-800/60 px-6 py-3 text-sm font-medium text-stone-200 hover:border-[#e86333]"
                >
                  <Phone className="h-4 w-4" />
                  {cvData.phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-stone-800 py-8 text-center text-xs text-stone-500">
        © 2026 {cvData.name}. All Rights Reserved.
      </footer>
    </div>
  );
}
