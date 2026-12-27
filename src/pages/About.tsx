import { site, socials } from "@/lib/site";

const experience = [
  {
    role: "Backend Engineering Intern",
    company: "Meta Software",
    period: "Sep 2026–Present",
    points: [
      "Implementing JWT authentication: token verification middleware and protected routes enforcing access control on API endpoints.",
      "Building TypeScript utilities for phone number and email normalization to standardize user input and ensure consistent data handling.",
      "Writing unit and integration tests with Jest and Supertest to verify business logic and HTTP API behavior.",
    ],
  },
];

const education = {
  school: "Misr University for Science and Technology (MUST)",
  location: "Cairo, Egypt",
  degree: "B.Sc. in Computer and Software Engineering",
  period: "2022–2027",
};

const certifications = [
  "React Web Development—DEPI, Round 1",
  "DevOps—DEPI, Round 4",
  "DevOps Training—Telecom Egypt (WE)",
];

const skills = [
  ["Languages", "TypeScript, JavaScript, HTML, CSS"],
  ["Backend", "Node.js, Express.js, REST APIs, JWT Authentication"],
  ["Frontend", "React.js"],
  ["Databases & Testing", "MongoDB, Jest, Supertest"],
  ["Cloud & DevOps", "AWS, Microsoft Azure, Docker, Kubernetes, Jenkins"],
  ["Integrations & Tools", "Azure AI Foundry, WhatsApp API, Clerk, Git"],
];

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="border-line border-b pb-8">
        <h1 className="text-ink font-serif text-5xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-6xl">
          A bit about me
        </h1>
      </header>

      <div className="py-10">
        <div className="text-ink-soft max-w-[65ch] space-y-4 text-[17px] leading-relaxed text-pretty">
          <p>
            I'm {site.name}, a {site.role.toLowerCase()} based in{" "}
            {site.location}, currently an engineering intern at Meta Software.
          </p>
          <p>
            I work across the stack—building and testing backend services with
            Node.js and Express, shipping full-stack products with React, and
            integrating third-party APIs from WhatsApp to Azure AI.
          </p>
          <p>
            What I care about most is code that the next developer can read, and
            systems that stay calm under load.
          </p>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-[7fr_5fr]">
          <section>
            <h2 className="text-ink mb-6 font-serif text-2xl">Experience</h2>
            <div className="flex flex-col gap-6">
              {experience.map((job) => (
                <div key={job.role}>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-ink text-[17px] font-medium">
                      {job.role}
                    </h3>
                    <span className="text-ink-soft text-sm">{job.company}</span>
                  </div>
                  <p className="text-ink-faint mt-1 text-xs font-medium tracking-[0.06em] uppercase tabular-nums">
                    {job.period}
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="bg-accent mt-2 size-1 shrink-0 rounded-full" />
                        <p className="text-ink-soft text-[15px] leading-relaxed">
                          {point}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-ink mt-12 mb-5 font-serif text-2xl">
              Education
            </h2>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-ink text-[17px] font-medium">
                {education.school}
              </h3>
              <span className="text-ink-soft text-sm">
                {education.location}
              </span>
            </div>
            <p className="text-ink-soft mt-0.5 text-sm">{education.degree}</p>
            <p className="text-ink-faint mt-2 text-xs font-medium tracking-[0.06em] uppercase tabular-nums">
              {education.period}
            </p>
          </section>

          <div className="space-y-10">
            <section>
              <h2 className="text-ink mb-4 font-serif text-2xl">Skillset</h2>
              <dl className="flex flex-col gap-3">
                {skills.map(([category, items]) => (
                  <div key={category}>
                    <dt className="text-ink text-[13px] font-medium">
                      {category}
                    </dt>
                    <dd className="text-ink-soft text-[15px] leading-relaxed">
                      {items}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="text-ink mb-4 font-serif text-2xl">
                Certifications
              </h2>
              <ul className="flex flex-col gap-2">
                {certifications.map((cert) => (
                  <li key={cert} className="flex gap-3">
                    <span className="bg-accent mt-2 size-1 shrink-0 rounded-full" />
                    <p className="text-ink-soft text-[15px] leading-relaxed">
                      {cert}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      <section className="border-line flex flex-wrap gap-x-8 gap-y-3 border-t pt-8">
        <a
          href={`mailto:${site.email}`}
          className="text-ink-soft decoration-line hover:text-ink hover:decoration-accent text-sm underline underline-offset-4 transition-colors"
        >
          {site.email}
        </a>
        <a
          href={`tel:${site.phone.replace(/\s/g, "")}`}
          className="text-ink-soft decoration-line hover:text-ink hover:decoration-accent text-sm tabular-nums underline underline-offset-4 transition-colors"
        >
          {site.phone}
        </a>
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-soft decoration-line hover:text-ink hover:decoration-accent text-sm underline underline-offset-4 transition-colors"
        >
          GitHub
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-soft decoration-line hover:text-ink hover:decoration-accent text-sm underline underline-offset-4 transition-colors"
        >
          LinkedIn
        </a>
      </section>
    </div>
  );
}
