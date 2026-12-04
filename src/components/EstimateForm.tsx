"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { submitEstimate } from "@/app/contact/actions";
import { site, telHref } from "@/data/site";
import {
  OTHER_SERVICE,
  SERVICE_STATE,
  SERVICE_STATE_NAME,
  emptyValues,
  maxLength,
  readValues,
  validateEstimate,
  type EstimateErrors,
  type EstimateField,
  type EstimateState,
} from "@/lib/estimate";
import { Icon } from "./ui";

export function EstimateForm({
  services,
  defaultService,
}: {
  services: { slug: string; name: string }[];
  defaultService: string;
}) {
  const initial: EstimateState = { status: "idle", errors: {}, values: { ...emptyValues, service: defaultService } };
  const [state, action, pending] = useActionState(submitEstimate, initial);
  const [clientErrors, setClientErrors] = useState<EstimateErrors | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const errors = clientErrors ?? state.errors;

  useEffect(() => {
    if (state.status === "success") success.current?.focus();
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  useEffect(() => {
    if (clientErrors) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [clientErrors]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    const found = validateEstimate(readValues(data), services.map((s) => s.slug));
    if (Object.keys(found).length > 0) {
      setClientErrors(found);
      return;
    }
    setClientErrors(null);
    startTransition(() => action(data));
  }

  if (state.status === "success") {
    return (
      <div ref={success} className="form-success" tabIndex={-1} role="status">
        <Icon name="check-circle" />
        <h2>Request received</h2>
        <p>Thank you, {state.values.name}. Your estimate request was sent. We will contact you using the details you provided.</p>
      </div>
    );
  }

  const field = (name: EstimateField) => ({
    id: name,
    name,
    maxLength: maxLength[name],
    defaultValue: state.values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const error = (name: EstimateField) =>
    errors[name] && (
      <p className="field-error" id={`${name}-error`}>
        <Icon name="exclamation-triangle" /> {errors[name]}
      </p>
    );

  const message = clientErrors ? "Please correct the highlighted fields." : state.message;

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate className="form">
      <p className="form-hint">
        We serve homes in {SERVICE_STATE_NAME} only. Tell us what you want done and how to reach you.
      </p>

      <div role="alert">{message && !pending && <p className="form-alert">{message}</p>}</div>

      <div className="field full">
        <label htmlFor="name">Name</label>
        <input {...field("name")} type="text" autoComplete="name" required />
        {error("name")}
      </div>

      <div className="field full">
        <label htmlFor="address">Street address</label>
        <input {...field("address")} type="text" autoComplete="street-address" required />
        {error("address")}
      </div>

      <div className="field">
        <label htmlFor="city">City</label>
        <input {...field("city")} type="text" autoComplete="address-level2" required />
        {error("city")}
      </div>

      <div className="field">
        <label htmlFor="state">State</label>
        <input
          id="state"
          name="state"
          type="text"
          value={`${SERVICE_STATE} — ${SERVICE_STATE_NAME}`}
          readOnly
          aria-readonly="true"
          aria-describedby="state-hint"
        />
        <p className="form-hint" id="state-hint">
          {SERVICE_STATE_NAME} only
        </p>
      </div>

      <div className="field">
        <label htmlFor="zip">ZIP code</label>
        <input {...field("zip")} type="text" autoComplete="postal-code" inputMode="numeric" required />
        {error("zip")}
      </div>

      <div className="field">
        <label htmlFor="phone">Phone number</label>
        <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" required />
        {error("phone")}
      </div>

      <div className="field full">
        <label htmlFor="email">Email</label>
        <input {...field("email")} type="email" autoComplete="email" required />
        {error("email")}
      </div>

      <div className="field full">
        <label htmlFor="service">Type of service</label>
        <select {...field("service")} required>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
          <option value={OTHER_SERVICE}>Something else</option>
        </select>
        {error("service")}
      </div>

      <div className="field full">
        <label htmlFor="description">What do you want done at your home?</label>
        <textarea
          {...field("description")}
          rows={6}
          required
          placeholder="Describe the rooms, finishes, timeline or anything else that helps us understand the job."
        />
        {error("description")}
      </div>

      {/* Honeypot for bots. Hidden from people and assistive technology. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field full">
        <button type="submit" className="btn btn-primary" aria-disabled={pending}>
          <Icon name="calendar-check" />
          {pending ? "Sending…" : "Send Request"}
        </button>
        <p className="form-hint">
          We use these details only to respond to your request. Prefer to talk? <a href={telHref}>Call {site.phone.display}</a>.
        </p>
      </div>
    </form>
  );
}
