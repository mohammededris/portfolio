import { useForm } from "react-hook-form";
import { Turnstile } from "@marsidev/react-turnstile";
import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "@/lib/site";

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const inputClass =
  "w-full border-b border-line bg-transparent pb-3 text-[17px] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent";

export default function Contact() {
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  const onSubmit = () => {
    setTurnstileReady(false);
    setSent(true);
    reset();
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="border-line border-b pb-8">
        <h1 className="text-ink font-serif text-5xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-6xl">
          Let's trade ideas
        </h1>
        <p className="text-ink-soft mt-4 max-w-lg leading-relaxed text-pretty">
          Have a project, a role, or just something to discuss? Send a note— I
          usually reply within a day or two.
        </p>
      </header>

      {sent ? (
        <div className="border-line border-b py-12" role="status">
          <p className="text-success font-serif text-3xl text-balance">
            Thanks—your message is on its way.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setSent(false)}
              className="text-ink decoration-line hover:decoration-accent inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 transition-colors"
            >
              Send another message
            </button>
            <Link
              to="/"
              className="text-ink-soft hover:text-ink inline-flex min-h-11 items-center text-sm transition-colors"
            >
              Back to home
            </Link>
          </div>
        </div>
      ) : (
        <form
          action="/"
          data-turnstile-action
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-xl space-y-8 py-10"
        >
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-ink-faint mb-2 block text-xs font-medium tracking-[0.08em] uppercase"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={inputClass}
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p id="name-error" className="text-accent-ink mt-2 text-xs">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-ink-faint mb-2 block text-xs font-medium tracking-[0.08em] uppercase"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputClass}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    message: "Enter a valid email",
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  },
                })}
              />
              {errors.email && (
                <p id="email-error" className="text-accent-ink mt-2 text-xs">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="text-ink-faint mb-2 block text-xs font-medium tracking-[0.08em] uppercase"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="What's on your mind?"
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${inputClass} resize-y`}
              {...register("message", { required: "Message is required" })}
            />
            {errors.message && (
              <p id="message-error" className="text-accent-ink mt-2 text-xs">
                {errors.message.message}
              </p>
            )}
          </div>

          <div>
            <Turnstile
              siteKey={site.turnstileSiteKey}
              onSuccess={() => setTurnstileReady(true)}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !turnstileReady}
            className="bg-ink text-canvas hover:bg-accent inline-flex min-h-11 items-center gap-2 px-6 text-sm font-medium transition-colors active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send message
          </button>
        </form>
      )}

      <p className="text-ink-faint pt-6 text-sm">
        Prefer email?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-ink-soft decoration-line hover:text-ink hover:decoration-accent underline underline-offset-4 transition-colors"
        >
          {site.email}
        </a>
      </p>
    </div>
  );
}
