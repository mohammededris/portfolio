import { ArrowUpRight } from "lucide-react";
import { socials } from "@/lib/site";

const projects = [
  {
    name: "MUSTCapacity",
    subtitle: "Seat Availability Notification System",
    year: "2025",
    description:
      "A full-stack app that monitors course seat availability at MUST and notifies students the moment seats open, with change detection and automated notification workflows. Integrated the WhatsApp messaging API and sent 3,000+ notifications to students.",
    stack: ["Express.js", "MongoDB", "React", "Clerk", "WhatsApp API"],
    link: "https://mustcapacity.anylabs.dev/",
  },
  {
    name: "MUSTScheduleMaker",
    subtitle: "AI-Powered Schedule Maker",
    year: "2025",
    description:
      "AI-powered course schedule creation for MUST students, powered by Azure AI Foundry behind RESTful Express.js and MongoDB APIs. Deployed on Microsoft Azure and processed 600+ API requests.",
    stack: ["Express.js", "MongoDB", "React", "Azure AI Foundry"],
    link: "https://mustschedulemaker.anylabs.dev/",
  },
  {
    name: "Benago",
    subtitle: "Online Courses Platform",
    year: "2026",
    description:
      "A full-stack online courses platform for a client, currently in active development. The React landing page and user authentication with Clerk are live, with the backend and data layer built in Express.js and MongoDB.",
    stack: ["React", "Express.js", "MongoDB", "Clerk"],
    link: "https://benago-landing-page.vercel.app/",
  },
];

export default function Projects() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="border-line border-b pb-8">
        <h1 className="text-ink font-serif text-5xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-6xl">
          A few things I've built
        </h1>
        <p className="text-ink-soft mt-4 max-w-lg leading-relaxed text-pretty">
          Things I've built end-to-end—monitoring, notification, AI integrations
          and client platforms.
        </p>
      </header>

      <ol>
        {projects.map((project, i) => (
          <li key={project.name} className="border-line border-b">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group hover:bg-panel/70 focus-visible:bg-panel/70 grid gap-3 rounded-lg py-8 transition-colors sm:grid-cols-[36px_1fr_auto] sm:gap-6 sm:px-4"
            >
              <span className="text-ink-faint font-mono text-xs tabular-nums sm:pt-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="max-w-2xl">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-ink group-hover:text-accent-ink font-serif text-2xl leading-tight transition-colors">
                    {project.name}
                  </h2>
                  <span className="text-ink-soft text-xs font-medium">
                    {project.subtitle}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-ink-faint group-hover:text-accent-ink size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:hidden"
                  />
                </div>
                <p className="text-ink-faint mt-1 text-xs font-medium tracking-[0.06em] uppercase tabular-nums">
                  {project.year}
                </p>
                <p className="text-ink-soft mt-2.5 max-w-[65ch] text-[15px] leading-relaxed">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border-line bg-panel text-ink-soft rounded-md border px-2.5 py-0.5 text-xs"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <span
                aria-hidden="true"
                className="border-line text-ink-faint group-hover:border-accent group-hover:text-accent-ink hidden h-9 w-9 place-items-center rounded-full border transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:grid"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ol>

      <p className="text-ink-faint pt-8 text-sm">
        More experiments and smaller builds on{" "}
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-soft decoration-line hover:text-ink hover:decoration-accent underline underline-offset-4 transition-colors"
        >
          GitHub
        </a>
        .
      </p>
    </div>
  );
}
