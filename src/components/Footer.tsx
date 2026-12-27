import { Link } from "react-router-dom";
import { socials } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-ink font-serif text-lg">AnyLabs</p>
        <div className="flex items-center gap-4 text-sm">
          <Link
            to="/contact"
            className="text-ink-soft hover:text-ink transition-colors"
          >
            Contact
          </Link>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <p className="text-ink-faint text-xs tabular-nums">
          © {new Date().getFullYear()} me.anylabs.dev
        </p>
      </div>
    </footer>
  );
}
