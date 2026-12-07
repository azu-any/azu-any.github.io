"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send, X } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { LinkedInIcon } from "@/components/PuzzleIcons";

interface ConnectModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConnectModal({ open, onClose }: ConnectModalProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].connectModal;
  const opensNewTab = UI_COPY[lang].opensNewTab;
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(copy.subjectPrefix(name.trim()));
    const bodyLines = [
      message.trim(),
      "",
      name.trim() ? `— ${name.trim()}` : "",
      senderEmail.trim() ? `${copy.replyTo} ${senderEmail.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${SITE_META.email}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
    setSent(true);
    window.location.href = mailtoUrl;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[rgba(40,36,58,0.42)] p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="puebla-modal-card relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-[28px] border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_32px_80px_rgba(5,4,12,0.35)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--teal-dark)]">
              {copy.eyebrow}
            </p>
            <h2
              id="connect-modal-title"
              className="mt-1 text-[24px] font-semibold tracking-[-0.03em] text-ink"
            >
              {copy.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label={copy.closeLabel}
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-ink transition-colors hover:border-teal hover:bg-teal hover:text-[#13101c]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Direct channels: LinkedIn + Email */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={SITE_META.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 transition-all hover:border-teal hover:bg-[var(--surface-hover)]"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--lilac-soft)] text-ink transition-colors group-hover:bg-teal group-hover:text-[#13101c]">
                <LinkedInIcon className="h-4 w-4" />
              </span>
              <span className="text-left">
                <span className="block text-[13px] font-semibold text-ink">
                  LinkedIn
                </span>
                <span className="block text-[11.5px] text-[var(--muted)]">
                  /in/azuany-mila
                </span>
              </span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[var(--teal-dark)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">{opensNewTab}</span>
          </a>

          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5">
            <a
              href={`mailto:${SITE_META.email}`}
              className="group flex min-w-0 items-center gap-3"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--seafoam)] text-[var(--teal-dark)] transition-colors group-hover:bg-teal group-hover:text-[#13101c]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-[13px] font-semibold text-ink">
                  {copy.emailTitle}
                </span>
                <span className="block truncate text-[11.5px] text-[var(--muted)]">
                  {SITE_META.email}
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? copy.copiedEmail : copy.copyEmail}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-ink transition-colors hover:border-teal hover:text-[var(--teal-dark)]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[var(--teal-dark)]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {copied ? copy.copiedAnnouncement : ""}
        </p>

        {/* Quick message composer */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
            {copy.formEyebrow}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="connect-name"
                className="mb-1.5 block text-[12px] font-medium text-ink"
              >
                {copy.nameLabel}
              </label>
              <input
                id="connect-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[var(--muted-soft)] focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="connect-email"
                className="mb-1.5 block text-[12px] font-medium text-ink"
              >
                {copy.emailLabel}
              </label>
              <input
                id="connect-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[var(--muted-soft)] focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="connect-message"
              className="mb-1.5 block text-[12px] font-medium text-ink"
            >
              {copy.messageLabel}
            </label>
            <textarea
              id="connect-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.messagePlaceholder}
              className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] leading-[1.55] text-ink placeholder:text-[var(--muted-soft)] focus:border-teal focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[12px] text-[var(--muted)]" aria-live="polite">
              {sent ? copy.draftReady : copy.draftHint}
            </p>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.09em] text-[var(--paper)] transition-all hover:bg-teal hover:text-[#13101c]"
            >
              <span>{copy.send}</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
