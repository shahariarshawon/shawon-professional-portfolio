"use client";

import { ArrowUpRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiCodechef, SiCodeforces, SiLeetcode } from "react-icons/si";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { TContactInfo, TSocialLink } from "@/types/portfolio";

type TContactSectionProps = {
  contactInfo: TContactInfo | null;
  socialLinks: TSocialLink[];
};

type TFormValues = {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honey: string;
};

type TFormErrors = Partial<Record<keyof TFormValues, string>>;

const INITIAL_VALUES: TFormValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  honey: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_SOCIAL_LINKS: TSocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    url: "https://github.com/shahariarshawon",
    order: 1,
    isEnabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/alshahariar-dev",
    order: 2,
    isEnabled: true,
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    url: "https://codeforces.com/profile/Noobman15025",
    order: 3,
    isEnabled: true,
  },
  {
    id: "codechef",
    platform: "CodeChef",
    url: "https://www.codechef.com/users/noobman15025",
    order: 4,
    isEnabled: true,
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    url: "https://leetcode.com/u/sqB8urdHxJ/",
    order: 5,
    isEnabled: true,
  },
];

function getSocialIcon(platform: string) {
  const name = platform.toLowerCase();

  if (name.includes("github")) return <FaGithub size={14} aria-hidden="true" />;
  if (name.includes("linkedin"))
    return <FaLinkedin size={14} aria-hidden="true" />;
  if (name.includes("codeforces"))
    return <SiCodeforces size={14} aria-hidden="true" />;
  if (name.includes("codechef"))
    return <SiCodechef size={14} aria-hidden="true" />;
  if (name.includes("leetcode"))
    return <SiLeetcode size={14} aria-hidden="true" />;

  return <ArrowUpRight size={14} aria-hidden="true" />;
}

function validateForm(values: TFormValues): TFormErrors {
  const errors: TFormErrors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  } else if (fullName.length > 100) {
    errors.fullName = "Full name cannot exceed 100 characters.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_PATTERN.test(email) || email.length > 150) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Subject is required.";
  } else if (subject.length < 2) {
    errors.subject = "Subject must be at least 2 characters.";
  } else if (subject.length > 150) {
    errors.subject = "Subject cannot exceed 150 characters.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 3000) {
    errors.message = "Message cannot exceed 3000 characters.";
  }

  return errors;
}

export function ContactSection({
  contactInfo,
  socialLinks,
}: TContactSectionProps) {
  const email = contactInfo?.email || "shahariarshawon.dev@gmail.com";
  const phone = contactInfo?.phone || "+8801766566796";
  const whatsapp = contactInfo?.whatsapp || "+8801766566796";
  const location = contactInfo?.location || "Dhaka, Bangladesh";
  const whatsappDigits = whatsapp.replace(/\D/g, "");

  const [values, setValues] = useState<TFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<TFormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const visibleSocials = (
    socialLinks.length ? socialLinks : DEFAULT_SOCIAL_LINKS
  )
    .filter((link) => link.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  const handleFieldChange = (field: keyof TFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    // Silently ignore automated spam submissions
    if (values.honey.trim().length > 0) {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const payload = {
        name: values.fullName.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        _subject: "New Portfolio Contact — Al Shahariar Arafat Shawon",
        _replyto: values.email.trim(),
        _url: "https://www.shahariarshawon.me/#contact",
        _template: "table",
        _honey: values.honey,
      };

      const response = await fetch(
        "https://formsubmit.co/ajax/shahariarshawon.dev@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      let data: { success?: boolean | string; message?: string } | null = null;
      try {
        data = (await response.json()) as {
          success?: boolean | string;
          message?: string;
        };
      } catch {
        data = null;
      }

      const isConfirmedSuccess =
        response.ok &&
        data !== null &&
        String(data.success).toLowerCase() === "true";

      if (isConfirmedSuccess) {
        setStatus("success");
        setFeedback(
          "Your message has been sent successfully! Thank you for reaching out. I'll get back to you soon.",
        );
        setValues(INITIAL_VALUES);
      } else {
        setStatus("error");
        setFeedback(data?.message ? String(data.message) : "");
      }
    } catch {
      setStatus("error");
      setFeedback("");
    }
  };

  const mailtoFallbackHref = `mailto:${email}?subject=${encodeURIComponent(
    values.subject.trim() || "Portfolio Inquiry",
  )}&body=${encodeURIComponent(
    values.message.trim()
      ? `${values.message.trim()}\n\n— ${values.fullName.trim() || "Visitor"} (${values.email.trim() || ""})`
      : "",
  )}`;

  return (
    <section id="contact" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="09"
            eyebrow="Contact"
            title="Let's build something dependable together."
            description="Open to software engineering roles, remote opportunities, and collaborative product builds."
            meta="Direct Inquiry"
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14 md:mt-16">
          {/* Left Column: Editorial Contact Form (FormSubmit AJAX) */}
          <div className="lg:col-span-7">
            <Reveal delayMs={60}>
              <p className="editorial-kicker text-muted">Send a Message</p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5 border border-site bg-surface/40 p-6 sm:p-8"
              >
                {/* Honeypot field for spam protection */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-honey">Leave this field empty</label>
                  <input
                    id="contact-honey"
                    name="_honey"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honey}
                    onChange={(e) => handleFieldChange("honey", e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="editorial-kicker block text-muted"
                    >
                      Full Name <span className="text-highlight">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.fullName}
                      onChange={(e) =>
                        handleFieldChange("fullName", e.target.value)
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "contact-full-name-error" : undefined
                      }
                      className={cn(
                        "input-editorial mt-2",
                        errors.fullName && "border-red-600 dark:border-red-400",
                      )}
                    />
                    {errors.fullName ? (
                      <p
                        id="contact-full-name-error"
                        className="mt-1.5 text-xs text-red-700 dark:text-red-400"
                      >
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="editorial-kicker block text-muted"
                    >
                      Email Address <span className="text-highlight">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className={cn(
                        "input-editorial mt-2",
                        errors.email && "border-red-600 dark:border-red-400",
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-red-700 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="editorial-kicker block text-muted"
                  >
                    Subject <span className="text-highlight">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Role, project, or collaboration inquiry"
                    value={values.subject}
                    onChange={(e) =>
                      handleFieldChange("subject", e.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    className={cn(
                      "input-editorial mt-2",
                      errors.subject && "border-red-600 dark:border-red-400",
                    )}
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-red-700 dark:text-red-400"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="editorial-kicker block text-muted"
                  >
                    Message <span className="text-highlight">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Share a brief overview of your project, role, or timeline..."
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange("message", e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={cn(
                      "input-editorial mt-2 resize-y",
                      errors.message && "border-red-600 dark:border-red-400",
                    )}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-red-700 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="animate-editorial-fade flex items-start gap-3 border border-(--color-highlight) bg-site p-4 text-sm text-highlight"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.75}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <p>{feedback}</p>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="animate-editorial-fade space-y-2.5 border border-red-700/60 bg-site p-4 text-sm text-highlight dark:border-red-400/60"
                  >
                    <p>
                      Your message could not be sent. Please try again or
                      contact me directly at{" "}
                      <a
                        href={`mailto:${email}`}
                        className="underline underline-offset-4 hover:opacity-75"
                      >
                        {email}
                      </a>
                      .
                    </p>
                    {feedback ? (
                      <p className="text-xs text-muted">{feedback}</p>
                    ) : null}
                    <a
                      href={mailtoFallbackHref}
                      className="editorial-link gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
                    >
                      <span>Open in Email Client Instead</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-editorial"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2
                          size={14}
                          className="animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={14} strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-muted">
                    Delivered directly to {email}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>

          {/* Right Column: Direct Directory & Profiles */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <Reveal delayMs={120}>
              <div>
                <p className="editorial-kicker text-muted">Direct Directory</p>

                <div className="mt-6 divide-y divide-(--color-border) border-y border-site">
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 hover:bg-(--color-card) sm:px-3"
                  >
                    <div className="min-w-0">
                      <p className="editorial-kicker text-muted">Email</p>
                      <p className="mt-1.5 truncate text-base font-medium text-highlight">
                        {email}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.6}
                      className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-highlight"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={`tel:${phone}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 hover:bg-(--color-card) sm:px-3"
                  >
                    <div>
                      <p className="editorial-kicker text-muted">Phone</p>
                      <p className="mt-1.5 tabular-nums text-base font-medium text-highlight">
                        {phone}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.6}
                      className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-highlight"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 hover:bg-(--color-card) sm:px-3"
                  >
                    <div>
                      <p className="editorial-kicker text-muted">WhatsApp</p>
                      <p className="mt-1.5 tabular-nums text-base font-medium text-highlight">
                        {whatsapp}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.6}
                      className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-highlight"
                      aria-hidden="true"
                    />
                  </a>

                  <div className="flex items-center justify-between gap-4 py-5 sm:px-3">
                    <div>
                      <p className="editorial-kicker text-muted">Location</p>
                      <p className="mt-1.5 text-base font-medium text-highlight">
                        {location}
                      </p>
                    </div>

                    <span className="editorial-kicker text-muted">
                      Open to Remote
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-site pt-6">
                <p className="editorial-kicker text-muted">
                  Social &amp; Profiles
                </p>

                <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {visibleSocials.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.platform} profile (opens in new tab)`}
                        className="editorial-link gap-2 py-0.5 text-xs font-medium uppercase tracking-[0.14em] text-normal hover:text-highlight"
                      >
                        {getSocialIcon(link.platform)}
                        <span>{link.platform}</span>
                        <ArrowUpRight
                          size={12}
                          className="opacity-65"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="https://valorianstudio.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Valorian Studio website (opens in new tab)"
                      className="editorial-link gap-1.5 py-0.5 text-xs font-medium uppercase tracking-[0.14em] text-normal hover:text-highlight"
                    >
                      <span>Valorian Studio</span>
                      <ArrowUpRight
                        size={12}
                        className="opacity-65"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
