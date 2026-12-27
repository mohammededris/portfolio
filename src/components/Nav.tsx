import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
];

export default function Nav() {
  return (
    <header className="border-line bg-canvas/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <a
        href="#main-content"
        className="bg-ink text-canvas sr-only fixed top-3 left-3 z-50 px-3 py-2 text-sm font-medium focus:not-sr-only"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="text-ink inline-flex min-h-11 items-center font-serif text-[22px] leading-none"
        >
          AnyLabs
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "inline-flex min-h-11 items-center px-2.5 text-sm transition-colors sm:px-3",
                  "decoration-accent decoration-2 underline-offset-4",
                  isActive
                    ? "text-ink font-medium underline"
                    : "text-ink-soft hover:text-ink",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
