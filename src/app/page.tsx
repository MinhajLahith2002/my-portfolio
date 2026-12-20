"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  LoaderCircle,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Terminal,
  User,
  X,
} from "lucide-react";
import { cvData } from "@/data/cv";

type ModalSection = "about" | "resume" | "portfolio" | "contact" | null;

const typingRoles = [
  "Software Engineer",
  "Full Stack Developer",
];

const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

const skillBars = [
  { name: "Python & FastAPI", level: 92 },
  { name: "TypeScript & Node.js", level: 90 },
  { name: "React & Next.js", level: 88 },
  { name: "REST APIs & Webhooks", level: 94 },
  { name: "PostgreSQL / MongoDB / SQL", level: 86 },
  { name: "LLM Function Calling & AI Workflows", level: 88 },
];

const projectCategories = [
  "All",
  "AI & ML",
  "Data Science",
  "Backend & APIs",
  "Web & Full-Stack",
  "Mobile Apps",
];

const projectFocusAreas: Partial<Record<string, string[]>> = {
  "AI-Powered Multi-Branch Retail POS & Inventory Management System": [
    "AI & ML",
    "Backend & APIs",
    "Web & Full-Stack",
  ],
  "Real-Time Payment Gateway & Behavioral Analytics": [
    "AI & ML",
    "Backend & APIs",
  ],
  "OrbitDrop — NASA Satellite Data Platform": [
    "Backend & APIs",
    "Web & Full-Stack",
  ],
  "Smart Campus Operations Hub": ["Backend & APIs", "Web & Full-Stack"],
  "MediBridge Care — Student Health & Wellness Portal": [
    "Backend & APIs",
    "Web & Full-Stack",
  ],
  "Student Management System": ["Backend & APIs", "Web & Full-Stack"],
  "Restaurant Profit Prediction — Linear Regression": ["Data Science"],
  "Airline Tweet Sentiment Analysis": ["AI & ML", "Data Science"],
  "Salary Prediction with Regression Models": ["Data Science"],
  "AI Trip Planner": ["AI & ML", "Backend & APIs", "Web & Full-Stack"],
  "ReTechX — E-Waste Management Platform": ["Web & Full-Stack"],
  "QuickShow — Movie Booking Platform": ["Backend & APIs", "Web & Full-Stack"],
  "QuickBlog — AI-Assisted Blogging Platform": [
    "AI & ML",
    "Backend & APIs",
    "Web & Full-Stack",
  ],
  "Breathe — Student Mental Wellness App": [
    "Mobile Apps",
    "Backend & APIs",
    "AI & ML",
  ],
  "ServiQ — Local Services Marketplace": [
    "Web & Full-Stack",
    "Backend & APIs",
  ],
  "Smart Employee Management System": [
    "Web & Full-Stack",
    "Backend & APIs",
  ],
  "HealthBridge — Healthcare Management Platform": [
    "Web & Full-Stack",
    "Backend & APIs",
  ],
};

const categorizedProjects = cvData.projects.map((project) => {
  const focusAreas = projectFocusAreas[project.title];
  if (!focusAreas) {
    throw new Error(`Missing technical focus classification for "${project.title}"`);
  }
  return { ...project, focusAreas };
});

const projectTypeOptions = [
  { value: "all", label: "All Projects" },
  { value: "academic", label: "Academic Projects" },
  { value: "industry", label: "Industry Projects" },
  { value: "personal", label: "Personal Projects" },
];

const projectTypeLabels: Record<string, string> = {
  academic: "Academic Project",
  industry: "Industry Project",
  personal: "Personal Project",
};

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-1.5">
        <span className="h-[3px] w-10 rounded-full bg-[#009e66]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#009e66]" />
        <span className="h-[3px] w-10 rounded-full bg-[#009e66]" />
      </div>
    </div>
  );
}

export default function Home() {
  const [activeModal, setActiveModal] = useState<ModalSection>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState("All");
  const [projectTypeFilter, setProjectTypeFilter] = useState("all");
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [contactStatus, setContactStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  useEffect(() => {
    const current = typingRoles[roleIndex];
    const isComplete = !isDeleting && displayText === current;
    const timeout = setTimeout(
      () => {
        if (isComplete) {
          setIsDeleting(true);
        } else if (isDeleting) {
          if (displayText.length === 1) {
            setDisplayText("");
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % typingRoles.length);
          } else {
            setDisplayText(current.slice(0, displayText.length - 1));
          }
        } else {
          setDisplayText(current.slice(0, displayText.length + 1));
        }
      },
      isComplete ? 1400 : isDeleting ? 45 : 85
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const filteredProjects = categorizedProjects.filter(
    (project) =>
      (projectTypeFilter === "all" ||
        project.type === projectTypeFilter) &&
      (portfolioFilter === "All" ||
        project.focusAreas.includes(portfolioFilter))
  );

  const navItems: { id: Exclude<ModalSection, null>; label: string }[] = [
    { id: "about", label: "About" },
    { id: "resume", label: "Resume" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#101010] text-white">
      {/* HERO BACKGROUND PORTRAIT */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-35 lg:w-1/2 lg:opacity-75">
        <Image
          src="/profile.jpg"
          alt={cvData.name}
          fill
          className="object-cover object-top grayscale contrast-125"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/60" />
      </div>

      {/* TOP NAVIGATION */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <button
          onClick={() => setActiveModal(null)}
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#009e66] text-white">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="italic">mnm.</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModal(item.id)}
              className="text-sm font-medium text-neutral-300 transition-colors hover:text-[#009e66]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          className="rounded-md p-2 text-neutral-200 hover:bg-white/10 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="relative z-30 mx-6 flex flex-col gap-3 rounded-xl border border-neutral-800 bg-[#161616] p-5 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveModal(item.id);
                setMobileMenuOpen(false);
              }}
              className="text-left text-sm font-medium text-neutral-200 hover:text-[#009e66]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* CENTER HERO */}
      <main className="relative z-10 mx-auto flex h-[calc(100vh-140px)] max-w-7xl flex-col justify-center px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            {cvData.name}
          </h1>
          <h4 className="mt-4 text-xl font-normal text-neutral-200 sm:text-2xl">
            I&apos;m a{" "}
            <span className="font-semibold text-[#009e66]">{displayText}</span>
            <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-[#009e66] align-middle" />
          </h4>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-neutral-400">
            {cvData.location} · {cvData.availability}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setActiveModal("portfolio")}
              className="rounded-full bg-[#009e66] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#008556]"
            >
              View Portfolio
            </button>
            <button
              onClick={() => setActiveModal("about")}
              className="rounded-full border border-neutral-700 px-6 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-[#009e66] hover:text-[#009e66]"
            >
              About Me
            </button>
          </div>
        </motion.div>
      </main>

      {/* BOTTOM-LEFT LANGUAGE / STATUS */}
      <div className="fixed bottom-8 left-6 z-20 hidden -rotate-90 origin-bottom-left text-xs font-medium tracking-widest text-neutral-400 sm:block">
        ENG · UTC+5:30
      </div>

      {/* BOTTOM-RIGHT SOCIAL ICONS */}
      <div className="fixed bottom-8 right-6 z-20 flex flex-col items-center gap-4 text-neutral-300 sm:right-10">
        <a
          href={cvData.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="transition-colors hover:text-[#009e66]"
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
          className="transition-colors hover:text-[#009e66]"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
        <a
          href={`mailto:${cvData.email}`}
          aria-label="Email"
          className="transition-colors hover:text-[#009e66]"
        >
          <Mail className="h-4 w-4" />
        </a>
        <a
          href={`tel:${cvData.phone.replace(/\s+/g, "")}`}
          aria-label="Phone"
          className="transition-colors hover:text-[#009e66]"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>

      {/* FULL-SCREEN LIGHTBOX MODALS */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            key={activeModal}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#101010] px-6 py-12 sm:px-10"
          >
            <button
              onClick={() => setActiveModal(null)}
              aria-label="Close"
              className="fixed right-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 bg-[#161616] text-white transition-colors hover:border-[#009e66] hover:text-[#009e66] sm:right-10"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto max-w-5xl pt-6 pb-16">
              {/* ABOUT MODAL */}
              {activeModal === "about" && (
                <div>
                  <SectionHeader eyebrow="Get to know me" title="About Me" />

                  <div className="grid items-center gap-10 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <div className="relative mx-auto aspect-square max-w-xs overflow-hidden rounded-full border-4 border-[#1c1c1c]">
                        <Image
                          src="/profile.jpg"
                          alt={cvData.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-7">
                      <p className="text-sm font-semibold text-[#009e66]">
                        Who am i?
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-white">
                        I&apos;m {cvData.name}, a Software Engineer &amp; Full Stack Developer
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                        {cvData.summary}
                      </p>

                      <div className="mt-6 grid gap-3 border-t border-neutral-800 pt-6 text-sm sm:grid-cols-2">
                        <div>
                          <span className="text-neutral-400">Name: </span>
                          <span className="font-medium text-white">{cvData.name}</span>
                        </div>
                        <div>
                          <span className="text-neutral-400">Email: </span>
                          <a
                            href={`mailto:${cvData.email}`}
                            className="font-medium text-[#009e66] hover:underline"
                          >
                            {cvData.email}
                          </a>
                        </div>
                        <div>
                          <span className="text-neutral-400">From: </span>
                          <span className="font-medium text-white">{cvData.location}</span>
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <button
                          onClick={() => setActiveModal("contact")}
                          className="rounded-full bg-[#009e66] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#008556]"
                        >
                          Hire Me
                        </button>
                        <button
                          onClick={() => setActiveModal("resume")}
                          className="rounded-full border border-neutral-700 px-6 py-2.5 text-sm font-medium text-neutral-200 hover:border-[#009e66]"
                        >
                          View Resume
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* My Services */}
                  <div className="mt-20">
                    <h3 className="mb-8 text-2xl font-bold text-white">
                      What I Do
                    </h3>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        {
                          icon: Terminal,
                          title: "Backend & REST APIs",
                          desc: "Building scalable FastAPI & Node.js services with JWT/RBAC, webhooks, and idempotency.",
                        },
                        {
                          icon: Cpu,
                          title: "AI-Assisted Development",
                          desc: "LLM function calling, prompt evaluation, and database-validated AI query layers.",
                        },
                        {
                          icon: Code2,
                          title: "Full-Stack Web Apps",
                          desc: "Modern React, Next.js, and TypeScript applications with clean, responsive UI.",
                        },
                        {
                          icon: Database,
                          title: "Data & Schema Design",
                          desc: "PostgreSQL, MongoDB, and MySQL schema architecture with strong data integrity.",
                        },
                      ].map((srv) => {
                        const Icon = srv.icon;
                        return (
                          <div
                            key={srv.title}
                            className="rounded-xl border border-neutral-800 bg-[#161616] p-6 transition-colors hover:border-[#009e66]/60"
                          >
                            <Icon className="h-8 w-8 text-[#009e66]" />
                            <h4 className="mt-4 text-lg font-semibold text-white">
                              {srv.title}
                            </h4>
                            <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                              {srv.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* RESUME MODAL */}
              {activeModal === "resume" && (
                <div>
                  <SectionHeader eyebrow="Check out my Resume" title="Resume" />

                  <div className="grid gap-10 md:grid-cols-2">
                    {/* Education */}
                    <div>
                      <h3 className="mb-6 text-xl font-bold text-white">Education</h3>
                      <div className="border-l-2 border-[#009e66] bg-[#161616] p-6">
                        <span className="text-xs font-medium text-[#009e66]">
                          {cvData.education.period}
                        </span>
                        <h4 className="mt-1 text-lg font-semibold text-white">
                          {cvData.education.degree}
                        </h4>
                        <p className="mt-1 text-sm text-neutral-400">
                          {cvData.education.institution}
                        </p>
                      </div>

                      <h3 className="mt-10 mb-6 text-xl font-bold text-white">
                        Certifications
                      </h3>
                      <div className="space-y-4">
                        {cvData.certifications.map((cert) => (
                          <div
                            key={cert.title}
                            className="border-l-2 border-[#009e66] bg-[#161616] p-5"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h4 className="text-sm font-semibold text-white">
                                  {cert.title}
                                </h4>
                                <p className="mt-1 text-xs text-neutral-400">
                                  {cert.issuer}
                                </p>
                              </div>
                              <a
                                href={cert.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 text-xs text-[#009e66] hover:underline"
                              >
                                <Award className="h-3.5 w-3.5" />
                                View
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Experience */}
                    <div>
                      <h3 className="mb-6 text-xl font-bold text-white">Experience</h3>
                      <div className="space-y-4">
                        {cvData.experience.map((exp) => (
                        <div
                          key={exp.company}
                          className="border-l-2 border-[#009e66] bg-[#161616] p-6"
                        >
                          <span className="text-xs font-medium text-[#009e66]">
                            {exp.period}
                          </span>
                          <h4 className="mt-1 text-lg font-semibold text-white">
                            {exp.role}
                          </h4>
                          <p className="text-sm text-neutral-400">{exp.company}</p>
                          <ul className="mt-4 space-y-2.5">
                            {exp.highlights.map((h, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs leading-relaxed text-neutral-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#009e66]" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Skill Progress Bars */}
                  <div className="mt-16">
                    <h3 className="mb-8 text-xl font-bold text-white">My Skills</h3>
                    <div className="grid gap-6 md:grid-cols-2">
                      {skillBars.map((skill) => (
                        <div key={skill.name}>
                          <div className="mb-2 flex justify-between text-xs font-medium">
                            <span className="text-neutral-200">{skill.name}</span>
                            <span className="text-neutral-400">{skill.level}%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#1c1c1c]">
                            <div
                              className="h-full rounded-full bg-[#009e66]"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* PORTFOLIO MODAL */}
              {activeModal === "portfolio" && (
                <div>
                  <SectionHeader
                    eyebrow="Showcasing some of my best work"
                    title="Portfolio"
                  />

                  {/* Project Type Filters */}
                  <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-neutral-500">
                    Project Type
                  </p>
                  <div className="mb-6 flex flex-wrap justify-center gap-6">
                    {projectTypeOptions.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setProjectTypeFilter(type.value)}
                        className={`pb-1.5 text-sm font-medium transition-colors ${
                          projectTypeFilter === type.value
                            ? "border-b-2 border-[#009e66] text-[#009e66]"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>

                  {/* Technical Focus Filters */}
                  <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-neutral-500">
                    Technical Focus
                  </p>
                  <div className="mb-10 flex flex-wrap justify-center gap-6">
                    {projectCategories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setPortfolioFilter(category)}
                        className={`pb-1.5 text-sm font-medium transition-colors ${
                          portfolioFilter === category
                            ? "border-b-2 border-[#009e66] text-[#009e66]"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {filteredProjects.length === 0 ? (
                      <p className="text-center text-sm text-neutral-400 md:col-span-2">
                        No projects in this category yet.
                      </p>
                    ) : (
                      filteredProjects.map((project) => (
                      <div
                        key={project.title}
                        className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#161616] p-6"
                      >
                        <div>
                          <div className="flex flex-wrap gap-2">
                            <span className="inline-block rounded-full bg-[#009e66]/15 px-3 py-0.5 text-[11px] font-medium text-[#009e66]">
                              {projectTypeLabels[project.type]}
                            </span>
                            <span className="inline-block rounded-full bg-neutral-800 px-3 py-0.5 text-[11px] font-medium text-neutral-300">
                              {project.badge}
                            </span>
                          </div>
                          <h3 className="mt-3 text-lg font-semibold text-white">
                            {project.title}
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded bg-[#222] px-2 py-0.5 text-[11px] text-neutral-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <ul className="mt-4 space-y-2">
                            {project.bullets.map((b, idx) => (
                              <li
                                key={idx}
                                className="text-xs leading-relaxed text-neutral-400"
                              >
                                • {b}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3 border-t border-neutral-800 pt-4">
                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#009e66] hover:underline"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ))}
                        </div>
                      </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* CONTACT MODAL */}
              {activeModal === "contact" && (
                <div>
                  <SectionHeader
                    eyebrow="Feel free to contact me anytimes"
                    title="Get in Touch"
                  />

                  <div className="grid gap-10 md:grid-cols-12">
                    {/* Message Me Form */}
                    <AnimatePresence mode="wait" initial={false}>
                      {contactStatus === "success" ? (
                        <motion.div
                          key="contact-success"
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          role="status"
                          aria-live="polite"
                          className="flex flex-col items-start justify-center gap-4 md:col-span-7"
                        >
                          <CheckCircle2 className="h-10 w-10 text-[#009e66]" />
                          <div>
                            <h3 className="text-lg font-semibold text-white">
                              Message sent successfully
                            </h3>
                            <p className="mt-2 text-sm text-neutral-400">
                              Thanks for reaching out. I&apos;ll get back to you soon.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setContactStatus("idle")}
                            className="inline-flex items-center gap-2 rounded-full bg-[#009e66] px-7 py-3 text-sm font-medium text-white hover:bg-[#008556]"
                          >
                            Send another message
                          </button>
                        </motion.div>
                      ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      onSubmit={async (event) => {
                        event.preventDefault();
                        const form = event.currentTarget;
                        if (!formspreeEndpoint) {
                          setContactStatus("error");
                          return;
                        }

                        setContactStatus("sending");
                        try {
                          const response = await fetch(formspreeEndpoint, {
                            method: "POST",
                            headers: { Accept: "application/json" },
                            body: new FormData(form),
                          });
                          if (!response.ok) {
                            throw new Error("Formspree rejected the submission");
                          }

                          form.reset();
                          setContactStatus("success");
                        } catch {
                          setContactStatus("error");
                        }
                      }}
                      className="space-y-4 md:col-span-7"
                    >
                      <h3 className="text-lg font-semibold text-white">
                        Message Me
                      </h3>
                      <p className="text-xs text-neutral-400">
                        All fields are required. Please enter a valid email address.
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Name *"
                          autoComplete="name"
                          className="w-full rounded-md border border-neutral-800 bg-[#161616] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#009e66] focus:outline-none"
                        />
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="Email *"
                          autoComplete="email"
                          title="Enter a valid email address."
                          className="w-full rounded-md border border-neutral-800 bg-[#161616] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#009e66] focus:outline-none"
                        />
                      </div>
                      <input
                        type="text"
                        name="subject"
                        required
                        placeholder="Subject *"
                        className="w-full rounded-md border border-neutral-800 bg-[#161616] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#009e66] focus:outline-none"
                      />
                      <textarea
                        rows={5}
                        name="message"
                        required
                        placeholder="Message *"
                        className="w-full rounded-md border border-neutral-800 bg-[#161616] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#009e66] focus:outline-none"
                      />
                      {contactStatus === "error" && (
                        <p role="alert" className="text-sm text-red-400">
                          {formspreeEndpoint
                            ? "We couldn't send your message. Please try again or email me directly."
                            : "The contact form is not configured yet. Please email me directly."}
                        </p>
                      )}
                      {!formspreeEndpoint && (
                        <p className="text-sm text-neutral-400">
                          The contact form is temporarily unavailable. Please email me directly.
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={!formspreeEndpoint || contactStatus === "sending"}
                        className="inline-flex items-center gap-2 rounded-full bg-[#009e66] px-7 py-3 text-sm font-medium text-white hover:bg-[#008556] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {contactStatus === "sending" ? (
                          <LoaderCircle
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        {contactStatus === "sending" ? "Sending..." : "Send Message"}
                      </button>
                    </motion.form>
                      )}
                    </AnimatePresence>

                    {/* Contact Info */}
                    <div className="space-y-6 md:col-span-5">
                      <h3 className="text-lg font-semibold text-white">
                        Contact Info
                      </h3>
                      <p className="text-xs leading-relaxed text-neutral-400">
                        {cvData.availability}.
                      </p>

                      <div className="space-y-4 text-sm">
                        <div className="flex items-start gap-3">
                          <User className="mt-0.5 h-5 w-5 text-[#009e66]" />
                          <div>
                            <div className="font-medium text-white">Name</div>
                            <div className="text-xs text-neutral-400">
                              {cvData.name}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-5 w-5 text-[#009e66]" />
                          <div>
                            <div className="font-medium text-white">Location</div>
                            <div className="text-xs text-neutral-400">
                              {cvData.location}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="mt-0.5 h-5 w-5 text-[#009e66]" />
                          <div>
                            <div className="font-medium text-white">Call Me</div>
                            <div className="text-xs text-neutral-400">
                              {cvData.phone}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Mail className="mt-0.5 h-5 w-5 text-[#009e66]" />
                          <div>
                            <div className="font-medium text-white">Email Me</div>
                            <div className="text-xs text-neutral-400">
                              {cvData.email}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
