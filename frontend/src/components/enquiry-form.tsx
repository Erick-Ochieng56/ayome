"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/site";

export function EnquiryForm({ plotOptions = ["Land from a 5 acre plot", "Building services", "General enquiry"] }: { plotOptions?: string[] }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error" | "unavailable">("idle");
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint) { setState("unavailable"); return; }
    setState("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Form submission failed");
      setState("success");
      form.reset();
    } catch { setState("error"); }
  }

  return <div className="form-wrap" id="contact-form">
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Your name<input name="name" autoComplete="name" required placeholder="Name" /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="Phone number" /></label>
        <label>Email address <span>(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
        <label>What are you interested in?<select name="interest" defaultValue=""><option value="" disabled>Select an option</option>{plotOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label className="form-wide">Message<textarea name="message" rows={4} required placeholder="Tell us what you would like to know." /></label>
      </div>
      <div className="form-submit-row"><button className="button button-orange" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}<ArrowRight size={17} /></button>{!endpoint && <span className="form-note">The form is unavailable right now. Please use WhatsApp.</span>}</div>
      <div aria-live="polite" className="form-feedback">
        {state === "success" && <p className="success-message"><CheckCircle2 size={18} /> Thanks. Your enquiry has been sent.</p>}
        {state === "error" && <p className="error-message">We could not send your enquiry. Please try again or contact us on WhatsApp.</p>}
        {state === "unavailable" && <p className="error-message">The form is unavailable right now. Please contact us on WhatsApp.</p>}
      </div>
      <a className="form-whatsapp" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Continue on WhatsApp</a>
    </form>
  </div>;
}
