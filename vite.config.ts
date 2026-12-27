import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

type RouteMeta = {
  path: string;
  title: string;
  description: string;
  noscript: string;
};

const routeMeta: RouteMeta[] = [
  {
    path: "projects",
    title: "Projects — Mohammed Nasser | AnyLabs",
    description:
      "Selected full-stack and backend projects by Mohammed Nasser: MUSTCapacity (3,000+ notifications), MUSTScheduleMaker (Azure AI), and Benago.",
    noscript: `<main>
        <h1>Projects — Mohammed Nasser | AnyLabs</h1>
        <p>Selected full-stack and backend builds — monitoring, notification, AI integrations, and client platforms.</p>
        <ul>
          <li><a href="https://mustcapacity.anylabs.dev/">MUSTCapacity</a> (2025) — Seat availability notification system with Express.js, MongoDB, React, Clerk, and WhatsApp API. Sent 3,000+ notifications to students.</li>
          <li><a href="https://mustschedulemaker.anylabs.dev/">MUSTScheduleMaker</a> (2025) — AI-powered course schedule maker using Azure AI Foundry behind RESTful Express.js and MongoDB APIs. Processed 600+ API requests.</li>
          <li><a href="https://benago-landing-page.vercel.app/">Benago</a> (2026) — Full-stack online courses platform built with React, Express.js, MongoDB, and Clerk.</li>
        </ul>
        <p><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></p>
      </main>`,
  },
  {
    path: "about",
    title: "About — Mohammed Nasser | AnyLabs",
    description:
      "Learn about Mohammed Nasser, Backend Engineer in Cairo, Egypt — experience at Meta Software, MUST education, skills, and certifications.",
    noscript: `<main>
        <h1>About Mohammed Nasser — Backend Engineer</h1>
        <p>Backend engineer based in Cairo, Egypt, currently a Backend Engineering Intern at Meta Software (Sep 2026–Present). Studying B.Sc. in Computer and Software Engineering at Misr University for Science and Technology (MUST), 2022–2027.</p>
        <h2>Skills</h2>
        <p>TypeScript, JavaScript, Node.js, Express.js, REST APIs, JWT Authentication, React.js, MongoDB, Jest, Supertest, AWS, Microsoft Azure, Docker, Kubernetes, Jenkins, Azure AI Foundry, WhatsApp API, Clerk, Git.</p>
        <h2>Certifications</h2>
        <ul>
          <li>React Web Development — DEPI, Round 1</li>
          <li>DevOps — DEPI, Round 4</li>
          <li>DevOps Training — Telecom Egypt (WE)</li>
        </ul>
        <p>Email: <a href="mailto:mohammededris@anylabs.dev">mohammededris@anylabs.dev</a> | Phone: <a href="tel:+201145889968">+20 114 588 9968</a></p>
        <p><a href="/">Home</a> | <a href="/projects">Projects</a> | <a href="/contact">Contact</a></p>
      </main>`,
  },
  {
    path: "contact",
    title: "Contact — Mohammed Nasser | AnyLabs",
    description:
      "Get in touch with Mohammed Nasser at AnyLabs for backend engineering roles, full-stack projects, or technical collaborations.",
    noscript: `<main>
        <h1>Contact Mohammed Nasser — AnyLabs</h1>
        <p>Have a project, a role, or something to discuss? Reach out directly and usually expect a reply within a day or two.</p>
        <p>Email: <a href="mailto:mohammededris@anylabs.dev">mohammededris@anylabs.dev</a> | Phone: <a href="tel:+201145889968">+20 114 588 9968</a></p>
        <p><a href="/">Home</a> | <a href="/projects">Projects</a> | <a href="/about">About</a></p>
      </main>`,
  },
];

function stripFaqFromJsonLd(html: string): string {
  return html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (_, open: string, raw: string, close: string) => {
      const parsed = JSON.parse(raw) as {
        "@context": string;
        "@graph": Array<{ "@type": string }>;
      };
      const filtered = {
        ...parsed,
        "@graph": parsed["@graph"].filter(
          (item) => item["@type"] !== "FAQPage",
        ),
      };
      return `${open}${JSON.stringify(filtered, null, 2)}${close}`;
    },
  );
}

function prerenderRoutesPlugin(): Plugin {
  const rootDir = dirname(fileURLToPath(import.meta.url));
  return {
    name: "prerender-routes",
    apply: "build",
    closeBundle() {
      const distDir = join(rootDir, "dist");
      const baseHtml = readFileSync(join(distDir, "index.html"), "utf-8");

      for (const route of routeMeta) {
        const canonical = `https://anylabs.dev/${route.path}`;
        let html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${route.description}" />`,
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonical}" />`,
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${canonical}" />`,
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${route.title}" />`,
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${route.description}" />`,
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${route.title}" />`,
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${route.description}" />`,
          )
          .replace(
            /<noscript>[\s\S]*?<\/noscript>/,
            `<noscript>\n      ${route.noscript}\n    </noscript>`,
          );

        html = stripFaqFromJsonLd(html);

        const outDir = join(distDir, route.path);
        mkdirSync(outDir, { recursive: true });
        writeFileSync(join(outDir, "index.html"), html, "utf-8");
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderRoutesPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
