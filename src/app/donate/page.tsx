"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HeartHandshake,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Landmark,
  Receipt,
} from "lucide-react";
import {
  activePaymentProvider,
  CheckoutSessionResult,
  PaymentCurrency,
  PaymentFrequency,
  PaymentMethodType,
} from "@/lib/payments/provider";
import { isValidAmount, isValidEmail, sanitizeText } from "@/lib/validation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const SUGGESTED_ZMW = [250, 500, 1500, 3500];
const SUGGESTED_USD = [25, 50, 150, 350];

const PURPOSES = [
  "Where Most Needed (General Shelter Fund)",
  "Vulnerable Group Housing (VGH)",
  "Water, Sanitation & Hygiene (WASH)",
  "Land Rights & Tenure Security",
  "Disaster Response & Preparedness",
];

export default function DonatePage() {
  const [frequency, setFrequency] = useState<PaymentFrequency>("one-time");
  const [currency, setCurrency] = useState<PaymentCurrency>("ZMW");
  const [amount, setAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [purpose, setPurpose] = useState<string>(PURPOSES[0]);
  const [method, setMethod] = useState<PaymentMethodType>("simulated-card");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<CheckoutSessionResult | null>(null);

  const suggested = currency === "ZMW" ? SUGGESTED_ZMW : SUGGESTED_USD;
  const effectiveAmount = customAmount.trim() !== "" ? Number(customAmount) : amount;

  function handleCurrencySwitch(next: PaymentCurrency) {
    setCurrency(next);
    setCustomAmount("");
    setAmount(next === "ZMW" ? 500 : 50);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const cleanName = sanitizeText(donorName);
    const cleanEmail = sanitizeText(donorEmail);

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError("Please enter a valid email address for the simulated receipt.");
      return;
    }
    if (!isValidAmount(effectiveAmount)) {
      setError("Please enter a valid donation amount (minimum 10).");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy and demonstration acknowledgement.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await activePaymentProvider.processCheckout({
        donorName: cleanName,
        donorEmail: cleanEmail,
        amount: effectiveAmount,
        currency,
        frequency,
        purpose,
        method,
        consentAccepted: consent,
      });
      setReceipt(result);
    } catch {
      setError("Simulated checkout encountered an unexpected error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Donate" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Support Decent Shelter in Zambia
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Demonstrating an accessible, multi-currency donation experience supporting international cards and Zambian mobile money integrations via an abstracted payment architecture.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Mandatory Simulation Notice */}
          <div className="rounded-xl bg-amber-50 border border-amber-300 p-5 flex items-start gap-3 text-sm text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Simulated Demonstration Checkout — Do Not Enter Real Payment Details</p>
              <p className="mt-1 leading-relaxed">
                This GitHub Pages demonstration uses a simulated payment provider abstraction. No real card numbers or mobile money PINs are collected, and no actual financial transaction occurs. Official donations should be made via{" "}
                <a
                  href="https://habitatforhumanityzambia.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold"
                >
                  habitatforhumanityzambia.org
                </a>
                .
              </p>
            </div>
          </div>

          {receipt ? (
            <div className="rounded-2xl bg-white border border-emerald-200 shadow-sm p-8 space-y-6">
              <div className="flex items-center gap-3 text-emerald-700">
                <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Simulated Receipt — Not a Real Transaction
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Thank You for Testing the Donation Workflow
                  </h2>
                </div>
              </div>

              <p className="text-sm text-slate-600">{receipt.message}</p>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs text-slate-500">Transaction Reference</span>
                  <p className="font-mono font-bold text-slate-900">{receipt.reference}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Status</span>
                  <p className="font-bold text-emerald-700">{receipt.status}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Donor Name</span>
                  <p className="font-semibold text-slate-900">{receipt.receiptSummary.donorName}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Simulated Amount</span>
                  <p className="font-extrabold text-[#005596]">
                    {receipt.receiptSummary.currency} {receipt.receiptSummary.amount.toLocaleString()} (
                    {receipt.receiptSummary.frequency})
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Designated Purpose</span>
                  <p className="font-semibold text-slate-900">{receipt.receiptSummary.purpose}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Payment Method</span>
                  <p className="font-semibold text-slate-900">{receipt.receiptSummary.methodLabel}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#005596] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#003A68]"
                >
                  <Receipt className="h-4 w-4" aria-hidden="true" />
                  <span>Simulate Another Donation</span>
                </button>
                <Link
                  href="/"
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-7 space-y-6">
                {/* Frequency & Currency */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex rounded-lg bg-slate-100 p-1" role="group" aria-label="Donation frequency">
                    {(["one-time", "monthly"] as const).map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFrequency(freq)}
                        className={`rounded-md px-4 py-2 text-sm font-bold transition-colors ${
                          frequency === freq
                            ? "bg-[#005596] text-white shadow-xs"
                            : "text-slate-700 hover:text-slate-900"
                        }`}
                      >
                        {freq === "one-time" ? "One-Time Gift" : "Monthly Giving"}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-lg bg-slate-100 p-1" role="group" aria-label="Currency">
                    {(["ZMW", "USD"] as const).map((curr) => (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => handleCurrencySwitch(curr)}
                        className={`rounded-md px-3.5 py-2 text-xs font-extrabold transition-colors ${
                          currency === curr
                            ? "bg-white text-[#005596] shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Suggested Amounts */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                    Select Amount ({currency})
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {suggested.map((val) => {
                      const active = customAmount === "" && amount === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setAmount(val);
                            setCustomAmount("");
                          }}
                          className={`rounded-lg border py-3 text-sm font-extrabold transition-colors ${
                            active
                              ? "border-[#005596] bg-sky-50 text-[#005596]"
                              : "border-slate-300 text-slate-800 hover:border-[#005596]"
                          }`}
                        >
                          {currency} {val.toLocaleString()}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3">
                    <label htmlFor="custom-amount" className="block text-xs font-semibold text-slate-600 mb-1">
                      Or enter custom amount ({currency})
                    </label>
                    <input
                      id="custom-amount"
                      type="number"
                      min={10}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder={`Custom amount in ${currency}`}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Purpose */}
                <div>
                  <label htmlFor="donation-purpose" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Direct Your Support
                  </label>
                  <select
                    id="donation-purpose"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                  >
                    {PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Donor Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donor-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Mutale Banda"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="you@example.org"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Abstraction & Checkout */}
              <div className="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Simulated Payment Channel
                  </h2>
                  <div className="space-y-2.5">
                    {[
                      { id: "simulated-card" as const, label: "International Card (Visa / Mastercard)", icon: CreditCard },
                      { id: "simulated-airtel-money" as const, label: "Airtel Money Zambia", icon: Smartphone },
                      { id: "simulated-mtn-momo" as const, label: "MTN Mobile Money Zambia", icon: Smartphone },
                      { id: "simulated-bank-transfer" as const, label: "Bank EFT / Direct Transfer", icon: Landmark },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer text-sm transition-colors ${
                            method === opt.id
                              ? "border-[#005596] bg-white font-bold text-slate-900"
                              : "border-slate-200 bg-white/60 text-slate-700"
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={method === opt.id}
                            onChange={() => setMethod(opt.id)}
                            className="text-[#005596]"
                          />
                          <Icon className="h-4 w-4 text-[#005596] shrink-0" aria-hidden="true" />
                          <span>{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>

                  <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer pt-2">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#005596]"
                    />
                    <span>
                      I acknowledge this is a <strong>simulated demonstration checkout</strong> and consent to the{" "}
                      <Link href="/privacy/" className="text-[#005596] underline">
                        Privacy Notice
                      </Link>
                      .
                    </span>
                  </label>

                  {error && (
                    <div role="alert" className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                      {error}
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Simulated Total</span>
                    <span className="text-lg font-extrabold text-[#005596]">
                      {currency} {Number.isFinite(effectiveAmount) ? effectiveAmount.toLocaleString() : "0"}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F37021] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#d95e15] disabled:opacity-60 transition-colors"
                  >
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? "Simulating Checkout..." : "Complete Simulated Donation"}</span>
                  </button>
                  <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#005596]" aria-hidden="true" />
                    Provider-agnostic payment abstraction ready for production gateway
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
