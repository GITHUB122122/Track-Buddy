"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle, PhoneCall, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { submitEnquiry } from "@/components/contact/submitEnquiry";
import { images } from "@/data/site";

const inputClass =
  "w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/45 outline-none transition-colors focus:border-[#F2B441] focus:bg-white/15";

/** Callback request, sent to the enquiry inbox (app/api/enquiries). `trips`: published treks. */
export default function CTASection({ trips = [] }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const tripId = form.get("trip");
    const interest = tripId === "unsure" ? "Not sure yet" : trips.find((t) => t.id === tripId)?.title ?? "";
    setSending(true);
    setError("");
    const result = await submitEnquiry({
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email"),
      message: `Callback request. ${form.get("message")}`.trim(),
      interest,
    });
    setSending(false);
    if (result.ok) setSent(true);
    else if (result.reason === "rate-limited") setError("Too many enquiries from this connection. Please try again in a few minutes.");
    else setError(Object.values(result.fieldErrors ?? {})[0] ?? result.message ?? "We could not send your enquiry. Please try again.");
  };

  return (
    <section id="plan" className="scroll-mt-24 px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[36px] bg-[#0F2A24]">
        <Image src={images.lakeCabin} alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A24] via-[#0F2A24]/85 to-[#0F2A24]/40" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <div className="text-white">
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#F2B441]">
              <span className="h-px w-8 bg-[#F2B441]" />
              Plan with a human
            </p>
            <h2 className="font-display text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-6xl">
              Not sure which trail? <em className="font-normal italic text-[#F2B441]">Let&apos;s talk.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Tell us your fitness level and dates, and a trek leader will call you back within a few hours with an honest
              recommendation. No sales script.
            </p>
            <ul className="mt-8 space-y-3 text-white/80">
              <li className="flex items-center gap-3">
                <PhoneCall className="h-5 w-5 text-[#F2B441]" /> Callback from an actual trek leader
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[#F2B441]" /> Personal fitness and packing guidance
              </li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-white/15 bg-white/10 p-6 backdrop-blur-xl sm:p-8">
            {sent ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center text-center text-white" role="status">
                <CheckCircle2 className="h-14 w-14 text-[#F2B441]" />
                <p className="mt-5 font-display text-3xl">You&apos;re on our list.</p>
                <p className="mt-2 max-w-xs text-white/65">A trek leader will call you shortly. Start breaking in those boots.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-semibold text-[#F2B441] underline-offset-4 hover:underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <p className="font-display text-2xl text-white">Request a callback</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Full name</span>
                    <input required name="name" placeholder="Full name" className={inputClass} />
                  </label>
                  <label className="block">
                    <span className="sr-only">Phone number</span>
                    <input required type="tel" name="phone" placeholder="Phone number" className={inputClass} />
                  </label>
                </div>
                <label className="block">
                  <span className="sr-only">Email</span>
                  <input required type="email" name="email" placeholder="Email" className={inputClass} />
                </label>
                <label className="block">
                  <span className="sr-only">Trip you're interested in</span>
                  <select name="trip" defaultValue="" className={`${inputClass} cursor-pointer`}>
                    <option value="" className="text-[#0F2A24]">
                      Which trip interests you?
                    </option>
                    {trips.map((t) => (
                      <option key={t.id} value={t.id} className="text-[#0F2A24]">
                        {t.title}
                      </option>
                    ))}
                    <option value="unsure" className="text-[#0F2A24]">
                      Not sure yet, help me choose
                    </option>
                  </select>
                </label>
                <label className="block">
                  <span className="sr-only">Message</span>
                  <textarea required name="message" rows={3} placeholder="Dates, group size, fitness level…" className={`${inputClass} resize-none`} />
                </label>
                {error && (
                  <p role="alert" className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-[#F2B441]">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" className="w-full" disabled={sending}>
                  <Send className="h-4 w-4" />
                  {sending ? "Sending" : "Send enquiry"}
                </Button>
                <p className="text-center text-xs text-white/45">We never share your number. Ever.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
