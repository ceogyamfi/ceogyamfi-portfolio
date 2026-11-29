"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Check } from "lucide-react";
import { submitContactForm } from "@/actions/contact";
import type { ActionResult } from "@/types";

const initialState: ActionResult = { success: false, error: "" };

const inputClass =
  "w-full rounded-[10px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";
const labelClass = "mb-1.5 block text-xs font-medium text-zinc-600";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-[10px] bg-blue-500 py-3.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

export default function ContactForm() {
  const [state, action] = useFormState(submitContactForm, initialState);

  if (state.success) {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <Check size={22} aria-hidden />
        </span>
        <p className="mt-4 text-xl font-semibold tracking-[-0.03em]">Message sent.</p>
        <p className="mt-2 text-sm text-zinc-500">Thanks for reaching out — I’ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className={labelClass}>Subject</label>
        <input id="contact-subject" name="subject" type="text" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="contact-body" className={labelClass}>Message</label>
        <textarea id="contact-body" name="body" rows={6} required className={`${inputClass} resize-none`} />
      </div>
      {!state.success && state.error && (
        <p className="text-sm text-red-600" role="alert">{state.error}</p>
      )}
      <SubmitButton />
    </form>
  );
}
