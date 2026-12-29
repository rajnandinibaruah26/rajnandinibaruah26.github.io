"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, ExternalLink, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { PROFILE } from "@/data/portfolio";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

interface ContactSectionProps {
  onCopyEmail: () => void;
  onToast: (msg: string) => void;
}

export function ContactSection({ onCopyEmail, onToast }: ContactSectionProps) {
  const [statusMsg, setStatusMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatusMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMsg({ text: json.error || "Could not send message.", ok: false });
        return;
      }
      setStatusMsg({ text: "Message sent via Resend! I'll reply soon.", ok: true });
      onToast("Message delivered!");
      reset();
    } catch {
      setStatusMsg({ text: "Network error — please try again.", ok: false });
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      <div className="bg-white border border-blush-100 rounded-3xl p-6 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blush-600">
            05 / Connect
          </p>
          <h2 className="font-display font-extrabold text-3xl text-stone-900 tracking-tight">
            Let&apos;s build something fresh.
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Open to GenAI, ML/DL engineering, backend, and research internship opportunities. Reach out directly or send a note here.
          </p>

          <div className="space-y-2.5 pt-2 text-sm">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-cream border border-blush-100">
              <span className="font-mono text-xs text-stone-700 truncate">{PROFILE.email}</span>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-blush-200 text-xs font-semibold text-blush-600 hover:bg-blush-50 transition-colors shrink-0"
              >
                <Copy className="w-3 h-3" /> Copy
              </button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-2xl bg-cream border border-matcha-100">
              <span className="font-mono text-xs text-stone-700">
                {PROFILE.phone} • {PROFILE.location}
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-matcha-700 hover:underline"
              >
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-7 space-y-4" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              id="senderName"
              label="Name"
              placeholder="Your name"
              registration={register("name")}
              error={errors.name?.message}
            />
            <FormField
              id="senderEmail"
              label="Email"
              type="email"
              placeholder="you@company.com"
              registration={register("email")}
              error={errors.email?.message}
            />
          </div>
          <FormField
            id="senderMsg"
            label="Message"
            multiline
            rows={4}
            placeholder="Role, project idea, or research collaboration..."
            registration={register("message")}
            error={errors.message?.message}
          />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span
              className={`text-xs font-medium ${
                statusMsg ? (statusMsg.ok ? "text-matcha-700" : "text-blush-600") : "text-stone-400"
              }`}
            >
              {statusMsg ? statusMsg.text : "Protected by Zod validation • Powered by Resend"}
            </span>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send className="w-3.5 h-3.5" />
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
