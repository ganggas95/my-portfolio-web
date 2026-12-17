import { ProjectType } from "@/types/project.type";
import React from "react";
import FeaturedProjectCard from "./FeaturedProjectCard";
import "./Projects.modules.scss";

const ProjectSection: React.FC = () => {
  const projects = [
    {
      name: "SMMS — Smart Mosque Management System",
      category: "Android TV · Local-first",
      description:
        "An Android TV that acts as the mosque's display, server, and admin hub. The embedded Ktor service, Room database, and bundled React dashboard let mosque staff manage prayer schedules, officers, announcements, media, and Jumu'ah and Ramadan modes without a cloud dependency.",
      highlights: [
        "Compose for TV display, embedded Ktor API, Room/SQLite storage, and web admin in one installable APK.",
        "Prayer schedules, iqamah, officers, Jumu'ah, Ramadan, announcements, audio, media, and backup/restore managed from the TV-hosted dashboard.",
        "NTP/HTTP clock sync and ESP32 sound-system power control over the mosque LAN.",
      ],
      image: "/projects/smms-display.webp",
      imageAlt:
        "SMMS prayer-time display running on an Android TV, showing the next prayer and a countdown.",
      insetImage: "/projects/smms-dashboard.webp",
      insetImageAlt: "SMMS dashboard for mosque staff.",
      insetAspect: "landscape",
      tags: [
        "Kotlin",
        "Jetpack Compose",
        "Ktor",
        "Room",
        "React",
        "TypeScript",
        "ESP32",
      ],
      url: "",
      featured: true,
    },
    {
      name: "Absensi Sekolah — Student Attendance & Academic Platform",
      category: "Web platform + Android teacher app",
      description:
        "An end-to-end attendance and academic platform for a school: a FastAPI/PostgreSQL server, a role-based Next.js web app for admins and teachers, and an Android client for teachers. It covers daily and class attendance, integrated assessment, report cards, and on-premise deployment.",
      highlights: [
        "FastAPI + PostgreSQL/pgvector backend with JWT/RBAC, face verification (OpenCV SFace/YuNet), QR student cards, and PDF/Excel reports.",
        "Next.js workflows for scheduling, KBM attendance, integrated grading, and E-Rapor in KKM, K13, and Kurikulum Merdeka modes.",
        "Expo/React Native teacher app with server auto-discovery, attendance/KBM entry, homeroom recaps, and authenticated PDF report review.",
      ],
      image: "/projects/absensi-web.webp",
      imageAlt:
        "Absensi Sekolah web app showing E-Rapor configuration for a school year.",
      insetImage: "/projects/absensi-mobile.webp",
      insetImageAlt: "Absensi Guru Android app showing automatic server discovery.",
      insetAspect: "portrait",
      tags: [
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Next.js",
        "TypeScript",
        "React Native",
        "Expo",
        "OpenCV",
        "Docker",
      ],
      url: "",
      featured: true,
    },
    {
      name: "FlowClass — Education Management Platform",
      tags: [
        "NestJS",
        "PostgreSQL",
        "React",
        "Next.js",
        "TypeScript",
        "Docker",
        "n8n",
      ],
      description:
        "Enrollment management with recurring billing, invoicing workflows, prerequisites validation, and automated notifications/reminders. AI-assisted workflows were used to improve iteration speed, documentation quality, and code review throughput.",
      image: "/projects/gisbwsnt1.png",
      url: "",
    },
    {
      name: "Ministry of Health — BPJS Data Automation",
      tags: ["Python", "Apache Airflow", "Dask", "Pandas", "PostgreSQL"],
      description:
        "Automated healthcare data ingestion/cleansing with orchestrated pipelines for large datasets, improving data quality and reducing manual processing. AI-assisted workflows helped with troubleshooting, documentation, and data validation logic iteration.",
      image: "/images/hero.png",
      url: "",
    },
    {
      name: "Employee & Attendance System — Bima City Government",
      tags: ["FastAPI", "Flask", "PostgreSQL", "Redis", "Celery", "Vue.js"],
      description:
        "Integrated employee management, attendance devices, and secure data exchange (E‑Kinerja), including deployment, maintenance, and scaling. AI-assisted workflows supported problem solving and documentation for integrations and edge cases.",
      image: "sitampan.png",
      url: "",
    },
    {
      name: "Ludes.in — Point of Sales Platform",
      tags: ["NestJS", "PostgreSQL", "React", "Tailwind CSS", "React Native"],
      description:
        "Backend services and APIs for inventory & transaction management for SMEs, including testing and code review process improvements. AI-assisted workflows helped speed up implementation and review cycles.",
      image: "/images/hero.png",
      url: "",
    },
    {
      name: "Quokka HR — Frontend Migration (Vue 2 → Vue 3)",
      tags: ["Vue.js", "Vue 3", "Nuxt.js", "Vite", "GraphQL", "PostgreSQL"],
      description:
        "Led enterprise frontend architecture migration, improved maintainability, and mentored team members through reviews and collaboration. AI-assisted workflows supported refactoring, review, and documentation updates.",
      image: "quokkahr.png",
      url: "",
    },
    {
      name: "Ribath Al Musthofa — Foundation Website",
      tags: ["Website", "Non-profit", "Education"],
      description:
        "Foundation website highlighting free education, Qur'an memorization, and character building for the community.",
      image:
        "https://zhrvqlgrqqvltcpnrjkh.supabase.co/storage/v1/object/public/public-images/images/hero.jpg",
      url: "https://ribath-almusthofa.org/",
    },
  ] as ProjectType[];
  const featuredProjects = projects.filter((project) => project.featured);
  const selectedProjects = projects.filter((project) => !project.featured);

  return (
    <section className="py-14 w-full container project-section" id="projects">
      <div className="w-full flex flex-col justify-center items-center gap-y-10">
        <div className="w-full flex flex-col gap-y-2 items-center">
          <h1 className="text-center text-4xl">Selected Projects</h1>
          <p className="text-center text-white/80 max-w-2xl">
            Selected work across local-first infrastructure, school operations,
            SaaS, public services, and data automation.
          </p>
        </div>

        <div className="w-full flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Featured case studies
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
          </div>
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
            {featuredProjects.map((project) => (
              <FeaturedProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              More selected work
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
          </div>
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
            {selectedProjects.map((project) => {
              const hasLink = !!project.url?.trim();
              const CardWrapper = ({
                children,
              }: {
                children: React.ReactNode;
              }) =>
                hasLink ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg border border-white/10 bg-white/5 p-4 outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
                    aria-label={`Open project: ${project.name}`}
                  >
                    {children}
                  </a>
                ) : (
                  <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                    {children}
                  </div>
                );

              return (
                <CardWrapper key={project.name}>
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-lg font-semibold">{project.name}</h3>
                      {hasLink ? (
                        <span className="text-sm text-white/70">View</span>
                      ) : null}
                    </div>
                    <p className="text-sm text-white/80">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-row flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={`${project.name}-${t}`}
                        className="text-xs rounded-full bg-destructive/20 text-white px-2 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
