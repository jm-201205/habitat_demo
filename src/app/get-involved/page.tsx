"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, Building2, CheckCircle2, AlertCircle } from "lucide-react";
import { submitFormWithFallback } from "@/lib/api";
import { isValidEmail, isValidPhone, sanitizeText } from "@/lib/validation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const INTEREST_AREAS = [
  "Home Construction / Build Days",
  "WASH & Water Kiosk Support",
  "Community Financial Literacy",
  "Engineering / Technical Advisory",
  "Communications & Photography",
];

export default function GetInvolvedPage() {
  // Volunteer state
  const [vName, setVName] = useState("");
  const [vEmail, setVEmail] = useState("");
  const [vPhone, setVPhone] = useState("");
  const [vLocation, setVLocation] = useState("");
  const [vInterests, setVInterests] = useState<string[]>(["Home Construction / Build Days"]);
  const [vAvailability, setVAvailability] = useState("Weekends");
  const [vSkills, setVSkills] = useState("");
  const [vMessage, setVMessage] = useState("");
  const [vConsent, setVConsent] = useState(false);
  const [vStatus, setVStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [vFeedback, setVFeedback] = useState("");

  // Partnership state
  const [pOrg, setPOrg] = useState("");
  const [pPerson, setPPerson] = useState("");
  const [pEmail, setPEmail] = useState("");
  const [pPhone, setPPhone] = useState("");
  const [pCategory, setPCategory] = useState("Corporate Social Responsibility (CSR)");
  const [pCollaboration, setPCollaboration] = useState("");
  const [pMessage, setPMessage] = useState("");
  const [pStatus, setPStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [pFeedback, setPFeedback] = useState("");

  function toggleInterest(area: string) {
    setVInterests((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  }

  async function handleVolunteerSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sanitizeText(vName).length < 2) {
      setVStatus("error");
      setVFeedback("Please enter your full name.");
      return;
    }
    if (!isValidEmail(vEmail)) {
      setVStatus("error");
      setVFeedback("Please enter a valid email address.");
      return;
    }
    if (!isValidPhone(vPhone)) {
      setVStatus("error");
      setVFeedback("Please enter a valid phone number.");
      return;
    }
    if (!vConsent) {
      setVStatus("error");
      setVFeedback("Please confirm consent to process your volunteer enquiry.");
      return;
    }

    setVStatus("submitting");
    const res = await submitFormWithFallback("/api/volunteers", {
      fullName: sanitizeText(vName),
      email: sanitizeText(vEmail),
      phone: sanitizeText(vPhone),
      location: sanitizeText(vLocation),
      areasOfInterest: vInterests,
      availability: vAvailability,
      skills: sanitizeText(vSkills),
      message: sanitizeText(vMessage),
    });

    if (res.ok) {
      setVStatus("success");
      setVFeedback(`${res.message} (Reference: ${res.referenceId})`);
    } else {
      setVStatus("error");
      setVFeedback(res.message);
    }
  }

  async function handlePartnershipSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sanitizeText(pOrg).length < 2 || sanitizeText(pPerson).length < 2) {
      setPStatus("error");
      setPFeedback("Please enter both organisation name and contact person.");
      return;
    }
    if (!isValidEmail(pEmail)) {
      setPStatus("error");
      setPFeedback("Please enter a valid organisational email address.");
      return;
    }
    if (!isValidPhone(pPhone)) {
      setPStatus("error");
      setPFeedback("Please enter a valid telephone number.");
      return;
    }

    setPStatus("submitting");
    const res = await submitFormWithFallback("/api/partnerships", {
      organisationName: sanitizeText(pOrg),
      contactPerson: sanitizeText(pPerson),
      email: sanitizeText(pEmail),
      phone: sanitizeText(pPhone),
      category: pCategory,
      proposedCollaboration: sanitizeText(pCollaboration),
      message: sanitizeText(pMessage),
    });

    if (res.ok) {
      setPStatus("success");
      setPFeedback(`${res.message} (Reference: ${res.referenceId})`);
    } else {
      setPStatus("error");
      setPFeedback(res.message);
    }
  }

  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Get Involved" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Get Involved With Habitat Zambia
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Whether you volunteer your time on a build site or partner as an institution, your collaboration helps families achieve safe, decent shelter.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Volunteer Registration */}
          <div id="volunteer" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#005596]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Volunteer Registration (Demo)</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">Become a Volunteer</h2>
              <p className="text-sm text-slate-600">
                Register your interest in local build days, community mobilisation, or technical volunteering.
              </p>
            </div>

            <form onSubmit={handleVolunteerSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="v-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="v-name"
                    type="text"
                    required
                    value={vName}
                    onChange={(e) => setVName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="v-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="v-email"
                    type="email"
                    required
                    value={vEmail}
                    onChange={(e) => setVEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="v-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Phone <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="v-phone"
                    type="tel"
                    required
                    value={vPhone}
                    onChange={(e) => setVPhone(e.target.value)}
                    placeholder="+260..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="v-location" className="block text-xs font-bold text-slate-700 mb-1">
                    City / District
                  </label>
                  <input
                    id="v-location"
                    type="text"
                    value={vLocation}
                    onChange={(e) => setVLocation(e.target.value)}
                    placeholder="e.g. Lusaka"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-700 mb-1.5">Areas of Interest</span>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_AREAS.map((area) => {
                    const selected = vInterests.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleInterest(area)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold border transition-colors ${
                          selected
                            ? "bg-[#005596] text-white border-[#005596]"
                            : "bg-white text-slate-700 border-slate-300"
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="v-availability" className="block text-xs font-bold text-slate-700 mb-1">
                    Availability
                  </label>
                  <select
                    id="v-availability"
                    value={vAvailability}
                    onChange={(e) => setVAvailability(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  >
                    <option>Weekends</option>
                    <option>Weekdays</option>
                    <option>Corporate Build Day</option>
                    <option>Flexible / Project-Based</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="v-skills" className="block text-xs font-bold text-slate-700 mb-1">
                    Relevant Skills
                  </label>
                  <input
                    id="v-skills"
                    type="text"
                    value={vSkills}
                    onChange={(e) => setVSkills(e.target.value)}
                    placeholder="e.g. Masonry, Civil Engineering, Finance"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="v-message" className="block text-xs font-bold text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  id="v-message"
                  rows={3}
                  value={vMessage}
                  onChange={(e) => setVMessage(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vConsent}
                  onChange={(e) => setVConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#005596]"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/safeguarding/" className="text-[#005596] underline">
                    Safeguarding Commitment
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy/" className="text-[#005596] underline">
                    Privacy Notice
                  </Link>
                  . (Demonstration form).
                </span>
              </label>

              {vStatus === "error" && (
                <div role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{vFeedback}</span>
                </div>
              )}
              {vStatus === "success" && (
                <div role="status" className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{vFeedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={vStatus === "submitting"}
                className="w-full rounded-lg bg-[#005596] px-5 py-3 text-sm font-bold text-white hover:bg-[#003A68] disabled:opacity-60 transition-colors"
              >
                {vStatus === "submitting" ? "Submitting..." : "Submit Volunteer Registration"}
              </button>
            </form>
          </div>

          {/* Partnership Enquiry */}
          <div id="partnerships" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F37021]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Institutional Collaboration (Demo)</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">Corporate &amp; Institutional Partnerships</h2>
              <p className="text-sm text-slate-600">
                Propose a CSR build, WASH sponsorship, research collaboration, or public-private partnership.
              </p>
            </div>

            <form onSubmit={handlePartnershipSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="p-org" className="block text-xs font-bold text-slate-700 mb-1">
                    Organisation Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="p-org"
                    type="text"
                    required
                    value={pOrg}
                    onChange={(e) => setPOrg(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="p-person" className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Person <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="p-person"
                    type="text"
                    required
                    value={pPerson}
                    onChange={(e) => setPPerson(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="p-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="p-email"
                    type="email"
                    required
                    value={pEmail}
                    onChange={(e) => setPEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="p-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Phone <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="p-phone"
                    type="tel"
                    required
                    value={pPhone}
                    onChange={(e) => setPPhone(e.target.value)}
                    placeholder="+260..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="p-cat" className="block text-xs font-bold text-slate-700 mb-1">
                  Partnership Category
                </label>
                <select
                  id="p-cat"
                  value={pCategory}
                  onChange={(e) => setPCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                >
                  <option>Corporate Social Responsibility (CSR)</option>
                  <option>Government / Municipal Collaboration</option>
                  <option>NGO / Civil Society Coalition</option>
                  <option>Development Partner / Grant Funding</option>
                  <option>In-Kind Construction Materials</option>
                </select>
              </div>

              <div>
                <label htmlFor="p-collab" className="block text-xs font-bold text-slate-700 mb-1">
                  Proposed Collaboration Area
                </label>
                <input
                  id="p-collab"
                  type="text"
                  value={pCollaboration}
                  onChange={(e) => setPCollaboration(e.target.value)}
                  placeholder="e.g. Sponsoring a solar water kiosk in Lusaka"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="p-message" className="block text-xs font-bold text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  id="p-message"
                  rows={4}
                  value={pMessage}
                  onChange={(e) => setPMessage(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              {pStatus === "error" && (
                <div role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pFeedback}</span>
                </div>
              )}
              {pStatus === "success" && (
                <div role="status" className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pFeedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={pStatus === "submitting"}
                className="w-full rounded-lg bg-[#F37021] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#d95e15] disabled:opacity-60 transition-colors"
              >
                {pStatus === "submitting" ? "Submitting..." : "Submit Partnership Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
