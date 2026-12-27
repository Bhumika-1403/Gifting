"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not send message.");
        return;
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#6c574d]">
            Questions about diary timelines, bulk wedding favours, corporate hampers,
            or an existing order? Reach out to our gifting concierge.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3 rounded-2xl border border-[#8d7568]/15 bg-white/80 p-4">
              <Mail className="mt-0.5 h-5 w-5 text-[#945955]" />
              <div>
                <p className="text-xs font-semibold text-[#3a2b24]">Studio Email</p>
                <p className="text-xs text-[#6c574d]">hello@brandname-gifting.example</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[#8d7568]/15 bg-white/80 p-4">
              <MessageCircle className="mt-0.5 h-5 w-5 text-[#945955]" />
              <div>
                <p className="text-xs font-semibold text-[#3a2b24]">WhatsApp Concierge</p>
                <p className="text-xs text-[#6c574d]">Mon–Sat, 10 AM – 7 PM IST</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[#8d7568]/15 bg-white/80 p-4">
              <MapPin className="mt-0.5 h-5 w-5 text-[#945955]" />
              <div>
                <p className="text-xs font-semibold text-[#3a2b24]">Gifting Atelier</p>
                <p className="text-xs text-[#6c574d]">Mumbai, India · Shipping Pan-India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-[#8d7568]/15 bg-white/85 p-6 shadow-sm sm:p-8 lg:col-span-7">
          {status === "sent" ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#945955]" />
              <h2 className="mt-4 font-serif text-3xl text-[#3a2b24]">
                Message Received
              </h2>
              <p className="mt-2 text-sm text-[#6c574d]">
                Thank you for writing to us. Our studio team will reply shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full bg-[#3a2b24] px-6 py-2.5 text-xs font-medium text-[#faf6f0]"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                Send Us a Note
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3a2b24]">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Order query, custom diary, corporate gifting..."
                  className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3a2b24]">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-3 text-sm focus:border-[#945955] focus:outline-none"
                />
              </div>
              {errorMsg && (
                <p className="text-xs font-medium text-[#945955]">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-[#3a2b24] py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
