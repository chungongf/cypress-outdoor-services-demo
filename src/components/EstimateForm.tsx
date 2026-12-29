"use client";

import { FormEvent, useMemo, useState } from "react";
import { serviceOptions, site } from "@/lib/site";

type Variant = "compact" | "full";

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  preferredTime: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emptyForm: FormState = {
  name: "",
  phone: "",
  email: "",
  address: "",
  service: "",
  preferredTime: "",
  notes: "",
};

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function validate(values: FormState, variant: Variant): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Enter your name.";
  }
  const phoneDigits = digitsOnly(values.phone);
  if (phoneDigits.length < 10) {
    errors.phone = "Enter a 10-digit phone number.";
  }
  if (variant === "full" && values.email.trim()) {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
    if (!emailOk) {
      errors.email = "Enter a valid email, or leave this field blank.";
    }
  }
  if (values.address.trim().length < 5) {
    errors.address = "Enter the property address.";
  }
  if (!values.service) {
    errors.service = "Choose a service.";
  }
  if (!values.preferredTime.trim()) {
    errors.preferredTime =
      variant === "full" ? "Choose a preferred day or time." : "Choose a preferred time.";
  }
  return errors;
}

export function EstimateForm({ variant = "full" }: { variant?: Variant }) {
  const [values, setValues] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const timeLabel = variant === "full" ? "Preferred Day/Time" : "Preferred Time";

  const fieldClass =
    "mt-1.5 min-h-12 w-full rounded-xl border border-charcoal/15 bg-white px-3 text-base text-charcoal outline-none focus:border-moss focus:ring-2 focus:ring-moss/25";

  const summary = useMemo(() => {
    if (!submitted) return [];
    const rows = [
      ["Name", submitted.name],
      ["Phone", submitted.phone],
      ["Address", submitted.address],
      ["Service", submitted.service],
      [timeLabel, submitted.preferredTime],
    ];
    if (variant === "full") {
      if (submitted.email.trim()) rows.splice(2, 0, ["Email", submitted.email]);
      if (submitted.notes.trim()) rows.push(["Notes", submitted.notes]);
    }
    return rows;
  }, [submitted, timeLabel, variant]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values, variant);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null);
      return;
    }
    setSubmitted(values);
  }

  if (submitted) {
    return (
      <div
        className="rounded-3xl border border-moss/20 bg-white p-5 shadow-sm md:p-6"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm font-semibold tracking-wide text-clay uppercase">
          Demo confirmation
        </p>
        <h2 className="mt-2 font-heading text-2xl font-semibold text-charcoal">
          This is a demo. Nothing was sent.
        </h2>
        <p className="mt-3 text-base leading-7 text-muted">
          This form stays in your browser and does not create a request. If you
          are a real visitor, please call{" "}
          <a className="font-semibold text-cypress underline" href={site.phoneHref}>
            {site.phoneDisplay}
          </a>
          .
        </p>
        <dl className="mt-5 space-y-3 rounded-2xl bg-sand p-4">
          {summary.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                {label}
              </dt>
              <dd className="mt-1 text-sm text-charcoal">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-cypress px-5 font-semibold text-white"
          onClick={() => {
            setSubmitted(null);
            setValues(emptyForm);
            setErrors({});
          }}
        >
          Start another demo request
        </button>
      </div>
    );
  }

  return (
    <form
      className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-sm md:p-6"
      onSubmit={onSubmit}
      noValidate
    >
      <p className="text-sm font-semibold tracking-wide text-clay uppercase">
        Request an Estimate
      </p>
      <h2 className="mt-2 font-heading text-2xl font-semibold text-charcoal">
        Tell us about the property
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Demo form only. Submitting shows a confirmation on this page and does not
        send your details. Call{" "}
        <a className="font-semibold text-cypress underline" href={site.phoneHref}>
          {site.phoneDisplay}
        </a>{" "}
        for a real estimate.
      </p>

      <div className="mt-5 grid gap-4">
        <label className="block text-sm font-medium text-charcoal">
          Name
          <input
            className={fieldClass}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? <span className="mt-1 block text-sm text-clay">{errors.name}</span> : null}
        </label>

        <label className="block text-sm font-medium text-charcoal">
          Phone
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone ? <span className="mt-1 block text-sm text-clay">{errors.phone}</span> : null}
        </label>

        {variant === "full" ? (
          <label className="block text-sm font-medium text-charcoal">
            Email <span className="font-normal text-muted">(optional)</span>
            <input
              className={fieldClass}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
            />
            {errors.email ? <span className="mt-1 block text-sm text-clay">{errors.email}</span> : null}
          </label>
        ) : null}

        <label className="block text-sm font-medium text-charcoal">
          {variant === "full" ? "Property Address" : "Address"}
          <input
            className={fieldClass}
            name="address"
            autoComplete="street-address"
            value={values.address}
            onChange={(event) => update("address", event.target.value)}
          />
          {errors.address ? (
            <span className="mt-1 block text-sm text-clay">{errors.address}</span>
          ) : null}
        </label>

        <label className="block text-sm font-medium text-charcoal">
          Service
          <select
            className={fieldClass}
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <span className="mt-1 block text-sm text-clay">{errors.service}</span>
          ) : null}
        </label>

        <label className="block text-sm font-medium text-charcoal">
          {timeLabel}
          <select
            className={fieldClass}
            name="preferredTime"
            value={values.preferredTime}
            onChange={(event) => update("preferredTime", event.target.value)}
          >
            <option value="">Select a preference</option>
            {variant === "full" ? (
              <>
                <option>Weekday morning</option>
                <option>Weekday afternoon</option>
                <option>Saturday morning</option>
                <option>Flexible / first available</option>
              </>
            ) : (
              <>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Flexible</option>
              </>
            )}
          </select>
          {errors.preferredTime ? (
            <span className="mt-1 block text-sm text-clay">{errors.preferredTime}</span>
          ) : null}
        </label>

        {variant === "full" ? (
          <label className="block text-sm font-medium text-charcoal">
            Notes
            <textarea
              className={`${fieldClass} min-h-28 py-3`}
              name="notes"
              value={values.notes}
              onChange={(event) => update("notes", event.target.value)}
            />
          </label>
        ) : null}
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-clay px-5 font-semibold text-white hover:bg-clay-hover"
      >
        Request an Estimate
      </button>
    </form>
  );
}
