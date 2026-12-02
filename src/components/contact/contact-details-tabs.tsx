"use client";

import { useState } from "react";
import { contactInquiries } from "@/content/contact-inquiries";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export function ContactDetailsTabs() {
  const [activeId, setActiveId] = useState(contactInquiries[0].id);
  const active = contactInquiries.find((item) => item.id === activeId) ?? contactInquiries[0];
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(active.emailSubject)}`;

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">
        Choose an inquiry type for context on what to include when you reach out. Email or LinkedIn
        works best.
      </p>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Inquiry type">
        {contactInquiries.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`contact-tab-${item.id}`}
            aria-selected={activeId === item.id}
            aria-controls={`contact-panel-${item.id}`}
            onClick={() => setActiveId(item.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
              activeId === item.id
                ? "scale-[1.02] bg-charcoal text-ivory shadow-md"
                : "border border-charcoal/15 text-muted hover:-translate-y-px hover:border-violet hover:text-charcoal"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`contact-panel-${active.id}`}
        aria-labelledby={`contact-tab-${active.id}`}
        className="rounded-xl border border-charcoal/10 bg-ivory/40 p-6"
      >
        <h2 className="font-serif text-xl text-charcoal">{active.headline}</h2>
        <p className="mt-2 text-sm text-muted">Include the following in your message when you email:</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-charcoal">
          {active.details.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailto}
            className={cn(buttonVariants({ size: "lg" }), "bg-violet text-white hover:bg-violet/90")}
          >
            Email Ronit
          </a>
          <Link
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-charcoal/20")}
          >
            LinkedIn
          </Link>
        </div>
      </div>
    </div>
  );
}