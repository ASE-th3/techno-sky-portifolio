"use client";

import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { company } from "@/data/company";
import type { Content } from "@/data/content";
import { cn } from "@/lib/utils";
import type { ContactField } from "@/types";

type Values = Record<ContactField, string>;

const FIELDS: ContactField[] = ["name", "email", "subject", "message"];

const isValid: Record<ContactField, (value: string) => boolean> = {
  name: (v) => v.length > 0,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  subject: (v) => v.length > 0,
  message: (v) => v.length >= 10,
};

/**
 * There is no mail backend, so the form does not claim to send anything:
 * it validates, then hands the finished message to WhatsApp or the mail app.
 */
export function ContactForm({ t }: { t: Content["contact"]["form"] }) {
  const [invalid, setInvalid] = useState<Partial<Record<ContactField, boolean>>>({});
  const [link, setLink] = useState<string | null>(null);

  function compose(values: Values, channel: string) {
    const { labels } = t;
    if (channel === "email") {
      const body = `${values.message}\n\n${labels.name}: ${values.name}\n${labels.email}: ${values.email}`;
      return `mailto:${company.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    }
    const text = FIELDS.map((f) => `${labels[f]}: ${values[f]}`).join("\n");
    return `${company.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(FIELDS.map((f) => [f, String(data.get(f) ?? "").trim()])) as Values;
    const failed = FIELDS.filter((f) => !isValid[f](values[f]));
    setInvalid(Object.fromEntries(failed.map((f) => [f, true])));
    if (failed.length) {
      setLink(null);
      (form.elements.namedItem(failed[0]) as HTMLElement).focus();
      return;
    }
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value || "whatsapp";
    const href = compose(values, channel);
    setLink(href);
    if (channel === "email") window.location.href = href;
    else window.open(href, "_blank", "noopener,noreferrer");
  }

  function onChange(field: ContactField, value: string) {
    setLink(null);
    // Clear an error as soon as it is fixed; never raise one while typing.
    if (invalid[field] && isValid[field](value.trim())) setInvalid((prev) => ({ ...prev, [field]: false }));
  }

  const control = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    "aria-invalid": invalid[field] || undefined,
    "aria-describedby": invalid[field] ? `contact-${field}-error` : undefined,
    onChange: (e: { target: { value: string } }) => onChange(field, e.target.value),
    className: cn(
      "w-full rounded-xl border bg-navy px-4 py-3 text-base text-white transition-colors focus:border-cyan focus:outline-none",
      invalid[field] ? "border-danger" : "border-muted/40 hover:border-muted/70",
    ),
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-3xl bg-navy-2 p-6 sm:grid-cols-2 sm:p-10">
      {FIELDS.map((field) => (
        <div key={field} className={cn((field === "subject" || field === "message") && "sm:col-span-2")}>
          <label htmlFor={`contact-${field}`} className="mb-2 block font-medium">{t.labels[field]}</label>
          {field === "message" ? (
            <textarea rows={5} {...control(field)} />
          ) : (
            <input
              type={field === "email" ? "email" : "text"}
              autoComplete={field === "subject" ? "off" : field}
              dir={field === "email" ? "ltr" : undefined}
              {...control(field)}
            />
          )}
          {invalid[field] && (
            <p id={`contact-${field}-error`} className="mt-2 text-sm text-danger">{t.errors[field]}</p>
          )}
        </div>
      ))}
      <p className="text-sm text-muted sm:col-span-2">{t.note}</p>
      <Button type="submit" name="channel" value="whatsapp" icon={<WhatsAppIcon className="size-5" />}>{t.viaWhatsapp}</Button>
      <Button type="submit" name="channel" value="email" variant="outline" icon={<Mail aria-hidden className="size-5" />}>{t.viaEmail}</Button>
      <div role="status" className="sm:col-span-2 empty:hidden">
        {link && (
          <p className="rounded-xl border border-cyan/40 p-4">
            {t.ready}{" "}
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-cyan underline underline-offset-4">{t.retry}</a>
          </p>
        )}
      </div>
    </form>
  );
}
