"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { submitFormWithFallback } from "@/lib/api";
import { isValidEmail, sanitizeText } from "@/lib/validation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sanitizeText(name).length < 2) {
      setStatus("error");
      setFeedback("Please enter your name.");
      return;
    }
    if (!isValidEmail(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (sanitizeText(message).length < 10) {
      setStatus("error");
      setFeedback("Please enter a message (at least 10 characters).");
      return;
    }

    setStatus("submitting");
    const res = await submitFormWithFallback("/api/contact", {
      name: sanitizeText(name),
      email: sanitizeText(email),
      subject,
      message: sanitizeText(message),
    });

    if (res.ok) {
      setStatus("success");
      setFeedback(`${res.message} (Reference: ${res.referenceId})`);
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setStatus("error");
      setFeedback(res.message);
    }
  }

  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Contact Us</h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Reach the Habitat for Humanity Zambia National Office in Kabulonga, Lusaka, or send an enquiry using the demonstration contact form.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-5">
              <h2 className="text-xl font-extrabold text-slate-900">Lusaka National Office</h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#005596] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Physical &amp; Mailing Address</p>
                    <p>{SITE_CONFIG.contact.physicalAddress}</p>
                    <p>{SITE_CONFIG.contact.mailingAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#005596] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Telephone</p>
                    <p>{SITE_CONFIG.contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#005596] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Official Email</p>
                    <p>{SITE_CONFIG.contact.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#005596] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Office Hours</p>
                    <p>{SITE_CONFIG.contact.officeHours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5"
            >
              <h2 className="text-2xl font-extrabold text-slate-900">Send an Enquiry (Demo)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-xs font-bold text-slate-700 mb-1">
                  Enquiry Topic
                </label>
                <select
                  id="c-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
                >
                  <option>General Enquiry</option>
                  <option>Programmes &amp; Projects</option>
                  <option>Media &amp; Communications</option>
                  <option>Safeguarding &amp; Accountability</option>
                  <option>Corporate Partnerships</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-bold text-slate-700 mb-1">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              {status === "error" && (
                <div role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}
              {status === "success" && (
                <div role="status" className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="rounded-lg bg-[#005596] px-6 py-3 text-sm font-bold text-white hover:bg-[#003A68] disabled:opacity-60 transition-colors"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
