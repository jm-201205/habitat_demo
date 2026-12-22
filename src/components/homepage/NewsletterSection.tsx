"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { isValidEmail, sanitizeText } from "@/lib/validation";
import { submitFormWithFallback } from "@/lib/api";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = sanitizeText(email);
    const cleanName = sanitizeText(name);

    if (!isValidEmail(cleanEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setFeedback("Please confirm consent to receive updates in accordance with our Privacy Policy.");
      return;
    }

    setStatus("submitting");
    const res = await submitFormWithFallback("/api/newsletter", {
      name: cleanName,
      email: cleanEmail,
      consent,
    });

    if (res.ok) {
      setStatus("success");
      setFeedback(
        `Subscribed in demonstration mode (Ref: ${res.referenceId}). No personal data was transmitted to an external server.`
      );
      setEmail("");
      setName("");
      setConsent(false);
    } else {
      setStatus("error");
      setFeedback(res.message);
    }
  }

  return (
    <section className="bg-slate-50 border-t border-slate-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#005596]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stay Connected</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Receive Housing &amp; Community Impact Updates
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Follow community milestones, volunteer build opportunities, WASH updates, and policy briefings from across Zambia. You can unsubscribe at any time.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="newsletter-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name (Optional)
                </label>
                <input
                  id="newsletter-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chanda Mulenga"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="newsletter-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#005596]"
              />
              <span>
                I consent to receive Habitat for Humanity Zambia newsletter updates and have read the{" "}
                <Link href="/privacy/" className="text-[#005596] underline font-medium">
                  Privacy &amp; Data Protection notice
                </Link>
                . (Demonstration form — no live email list subscription).
              </span>
            </label>

            {status === "error" && (
              <div role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "success" && (
              <div role="status" className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full sm:w-auto rounded-lg bg-[#005596] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#003A68] disabled:opacity-60 transition-colors"
            >
              {status === "submitting" ? "Submitting..." : "Subscribe to Updates"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
