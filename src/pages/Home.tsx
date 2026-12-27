import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

const factCard: Array<[string, string]> = [
  ["Role", site.role],
  ["Based in", site.location],
  ["Currently", "Intern, Meta Software"],
  ["Education", "MUST — Class of 2027"],
];

const work = [
  "TypeScript",
  "Node.js",
  "Express.js",
  "React",
  "MongoDB",
  "AWS & Azure",
];

const faqs: Array<[string, string]> = [
  [
    "What kind of engineering work do you specialize in?",
    "I specialize in backend engineering, building REST APIs, authentication systems, automated workflows, and scalable web applications. I also work across the full stack when a project requires it, from database design to frontend integration and cloud deployment.",
  ],
  [
    "What projects have you worked on?",
    "I've built several production-oriented projects, including MUSTCapacity, a platform that delivered over 3,000 WhatsApp notifications, MUSTScheduleMaker, an AI-powered university scheduling tool that processed over 600 Azure AI API requests, and Benago. Each project focuses on solving a practical problem through software.",
  ],
  [
    "What is AnyLabs?",
    "AnyLabs is my engineering studio and the umbrella for the products and solutions I build. This portfolio showcases my individual engineering work, experiments, and projects developed under AnyLabs.",
  ],
  [
    "Are you open to opportunities and collaborations?",
    "Yes. I'm open to software engineering opportunities, internships, freelance projects, and technical collaborations. Feel free to reach out by email or through the contact page.",
  ],
];

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <section className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[7fr_5fr] lg:items-end">
        <div className="max-w-xl">
          <h1
            className="animate-rise text-ink font-serif text-[clamp(3.15rem,13vw,4.75rem)] leading-[0.95] tracking-[-0.02em] text-balance"
            style={{ animationDelay: "80ms" }}
          >
            Mohammed
            <br />
            Nasser
          </h1>

          <p
            className="animate-rise text-ink-soft mt-6 max-w-md text-lg leading-relaxed text-pretty"
            style={{ animationDelay: "160ms" }}
          >
            {site.tagline} I build and test backend services with Node.js and
            Express, ship full-stack products with React, and integrate
            platforms from WhatsApp to Azure AI.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href={`mailto:${site.email}`}
              className={cn(
                "bg-ink text-canvas inline-flex min-h-11 items-center justify-center gap-2 px-5 text-sm font-medium",
                "hover:bg-accent transition-colors active:scale-[0.99]",
              )}
            >
              Email me
            </a>
            <Link
              to="/projects"
              className="group text-ink hover:text-accent-ink inline-flex min-h-11 items-center gap-1.5 text-sm font-medium transition-colors"
            >
              View projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/about"
              className="text-ink-soft hover:text-ink inline-flex min-h-11 items-center text-sm underline-offset-4 transition-colors hover:underline"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-ink-soft hover:text-ink inline-flex min-h-11 items-center text-sm underline-offset-4 transition-colors hover:underline"
            >
              Contact
            </Link>
          </div>
        </div>

        <div
          className="animate-rise border-line bg-panel/60 rounded-2xl border p-6 sm:p-7"
          style={{ animationDelay: "320ms" }}
        >
          <h2 className="text-ink-faint text-xs font-medium tracking-[0.08em] uppercase">
            Snapshot
          </h2>
          <dl className="divide-line mt-4 divide-y">
            {factCard.map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <dt className="text-ink-soft text-sm">{label}</dt>
                <dd className="text-ink text-right text-sm font-medium tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-line flex flex-col gap-5 border-y py-8 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-ink-faint text-xs font-medium tracking-[0.08em] uppercase">
          What I work with
        </h2>
        <ul className="flex flex-wrap gap-2">
          {work.map((item) => (
            <li
              key={item}
              className="border-line bg-panel text-ink-soft rounded-full border px-3 py-1 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-14 sm:py-16">
        <h2 className="text-ink-faint text-xs font-medium tracking-[0.08em] uppercase">
          Frequently asked questions
        </h2>
        <dl className="divide-line mt-6 divide-y">
          {faqs.map(([question, answer]) => (
            <div key={question} className="py-5 first:pt-0">
              <dt className="text-ink font-serif text-xl leading-snug text-balance">
                {question}
              </dt>
              <dd className="text-ink-soft mt-2 max-w-[68ch] text-[15px] leading-relaxed">
                {answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
