"use client";

import { useState } from "react";
import { inquiryTypes } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormState = "idle" | "loading" | "success" | "error" | "unconfigured";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [inquiryType, setInquiryType] = useState<string>(inquiryTypes[0]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("inquiryType", inquiryType);
    const payload = Object.fromEntries(data.entries());

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string; unconfigured?: boolean };

    if (res.status === 503 && json.unconfigured) {
      setState("unconfigured");
      return;
    }
    if (!res.ok) {
      setState("error");
      setError(json.error ?? "Something went wrong.");
      return;
    }
    setState("success");
    trackEvent("contact_form_submit", { inquiry_type: inquiryType });
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="sr-only" aria-hidden>
        <Label htmlFor="website">Website</Label>
        <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required autoComplete="name" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="company">Company (optional)</Label>
        <Input id="company" name="company" autoComplete="organization" className="mt-1.5" />
      </div>

      <div>
        <Label htmlFor="inquiryType">Inquiry type</Label>
        <Select
          value={inquiryType}
          onValueChange={(value) => value && setInquiryType(value)}
        >
          <SelectTrigger id="inquiryType" className="mt-1.5 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {inquiryTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="message">Project description</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5"
          placeholder="Tell me about the brand, timeline, and what success looks like."
        />
      </div>

      <Button
        type="submit"
        disabled={state === "loading"}
        className="w-full bg-violet text-white hover:bg-violet/90 sm:w-auto"
      >
        {state === "loading" ? "Sending…" : "Send message"}
      </Button>

      {state === "success" && (
        <p className="text-sm text-violet" role="status">
          Thanks — your message was received.
        </p>
      )}
      {state === "error" && error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
      {state === "unconfigured" && (
        <p className="text-sm text-muted" role="status">
          Email delivery is not configured on this deployment. Use the mailto link above or set{" "}
          <code className="text-xs">RESEND_API_KEY</code> and{" "}
          <code className="text-xs">CONTACT_TO_EMAIL</code>.
        </p>
      )}
    </form>
  );
}