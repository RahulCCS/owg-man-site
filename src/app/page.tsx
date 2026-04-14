"use client";

import { useState } from "react";

export default function Home() {
  const companies = [
    {
      name: "PixelPaniPuri Labs",
      role: "Senior Frontend Alchemist",
      impact:
        "Rebuilt their client dashboard with blazing-fast React patterns and turned a 7-click workflow into a one-swipe automation ritual.",
    },
    {
      name: "BugBiryani Studios",
      role: "Fullstack Firefighter",
      impact:
        "Designed resilient APIs, then built a playful observability panel that made tracking production issues feel like an arcade game.",
    },
    {
      name: "DeployDhaba Cloud",
      role: "AI Product Engineer",
      impact:
        "Integrated YOLO-based object detection into a quality-assurance pipeline that flagged visual defects before they escaped to users.",
    },
    {
      name: "CtrlAltDelight Works",
      role: "Lead Experience Engineer",
      impact:
        "Created design systems with motion-first components that helped freelancers ship polished client portals in days, not months.",
    },
    {
      name: "404 Not Foundry",
      role: "Principal Freelance Architect",
      impact:
        "Led multi-client AI web builds, combining Next.js, TypeScript, and ML-assisted features to increase conversion and engagement.",
    },
  ];

  const projects = [
    {
      id: "visioncart-yolo-assistant",
      title: "VisionCart YOLO Assistant",
      description:
        "An AI-powered ecommerce assistant that identifies products from camera snapshots and auto-fills shopping lists in real time.",
      stack: "Next.js, FastAPI, YOLO, WebSockets",
      url: "https://example.com/bug-free-bazaar",
      likes: 214,
    },
    {
      id: "freelanceorbit-command-center",
      title: "FreelanceOrbit Command Center",
      description:
        "A single-pane workspace for managing proposals, invoices, contracts, and client updates with buttery micro-interactions.",
      stack: "Next.js, PostgreSQL, Prisma, Tailwind CSS",
      url: "https://example.com/pull-request-palace",
      likes: 167,
    },
    {
      id: "neonops-incident-radar",
      title: "NeonOps Incident Radar",
      description:
        "A visualization-heavy ops dashboard with animated timelines and smart anomaly cards for live infrastructure triage.",
      stack: "React, D3, Node.js, Redis",
      url: "https://example.com/stack-overflow-safehouse",
      likes: 289,
    },
  ];

  const [likesByProject, setLikesByProject] = useState(
    projects.reduce<Record<string, number>>((acc, project) => {
      acc[project.id] = project.likes;
      return acc;
    }, {}),
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,#8b5cf6_0%,transparent_35%),radial-gradient(circle_at_85%_20%,#06b6d4_0%,transparent_30%),linear-gradient(135deg,#0f172a_0%,#1e1b4b_45%,#111827_100%)] text-white">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16 md:px-10">
        <section className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md md:p-12">
          <p className="mb-4 inline-block rounded-full bg-pink-500/30 px-4 py-1 text-xs font-semibold tracking-[0.2em] uppercase">
            Personal Website
          </p>
          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            OWG Man
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-indigo-100 md:text-xl">
            Brilliant AI Fullstack Engineer with 10 years of shipping lovable
            digital products, freelancing across industries, and blending
            frontend polish with YOLO-powered AI features.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Next.js", "TypeScript", "AI/ML", "YOLO", "UI Motion", "Freelance Pro"].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </span>
              ),
            )}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold">Featured Projects</h2>
          <p className="mt-2 text-indigo-100">
            Three fun demos from an AI fullstack engineer who likes fast UIs and
            smarter backends.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-cyan-300/30 bg-cyan-500/10 p-6 transition hover:-translate-y-1 hover:bg-cyan-400/20"
            >
              <h2 className="text-xl font-bold">{project.title}</h2>
              <p className="mt-3 text-sm leading-6 text-cyan-50">
                {project.description}
              </p>
              <p className="mt-4 text-xs font-semibold tracking-wide text-cyan-200 uppercase">
                {project.stack}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-sm font-semibold text-cyan-100 underline decoration-cyan-200/60 underline-offset-4 transition hover:text-white"
              >
                Open demo
              </a>
              <button
                type="button"
                onClick={() =>
                  setLikesByProject((previous) => ({
                    ...previous,
                    [project.id]: previous[project.id] + 1,
                  }))
                }
                className="mt-4 block rounded-full border border-cyan-200/50 bg-cyan-950/40 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-900/60"
              >
                Like this project ({likesByProject[project.id]} likes)
              </button>
            </article>
          ))}
          </div>
        </section>

        <section className="rounded-3xl border border-fuchsia-300/30 bg-fuchsia-500/10 p-8 md:p-10">
          <h2 className="text-3xl font-extrabold">Experience Highlights</h2>
          <p className="mt-2 text-fuchsia-100">
            Top 5 legendary companies where OWG Man transformed chaos into
            shipping velocity.
          </p>
          <div className="mt-6 grid gap-4">
            {companies.map((company) => (
              <article
                key={company.name}
                className="rounded-xl border border-white/20 bg-black/20 p-5"
              >
                <h3 className="text-lg font-bold text-fuchsia-100">
                  {company.name}
                </h3>
                <p className="text-sm font-semibold text-fuchsia-200">
                  {company.role}
                </p>
                <p className="mt-2 text-sm leading-6 text-fuchsia-50">
                  {company.impact}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-emerald-300/30 bg-emerald-500/10 p-8 text-center md:p-10">
          <h2 className="text-3xl font-extrabold">Why clients hire him</h2>
          <p className="mx-auto mt-4 max-w-3xl text-emerald-50">
            OWG Man combines a designer&apos;s eye, an engineer&apos;s rigor, and a
            freelancer&apos;s execution speed. He prototypes fast, scales cleanly,
            and always sneaks in delightful frontend details that users remember.
          </p>
        </section>
      </main>
    </div>
  );
}
