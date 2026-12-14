"use client";

import { useMemo, useState } from "react";
import { site, smsHref, mailHref, telHref } from "@/data/site";
import { Icon } from "./ui";

const defaultSmsBody =
  "Hi Mark’s Painting and Home Improvements — I’d like a free estimate. My project is in Connecticut.";

export function ContactChannels({
  services,
  defaultService = "",
}: {
  services: { slug: string; name: string }[];
  defaultService?: string;
}) {
  const [service, setService] = useState(defaultService);
  const selectedName = useMemo(() => {
    if (!service) return "Home Improvement";
    if (service === "other") return "Something else";
    return services.find((s) => s.slug === service)?.name || "Home Improvement";
  }, [service, services]);

  const smsBody = service
    ? `Hi Mark’s Painting and Home Improvements — I’d like a free estimate for ${selectedName} in Connecticut.`
    : defaultSmsBody;

  const emailSubject = `Estimate request: ${selectedName}`;
  const emailBody = [
    "Hello Mark’s Painting and Home Improvements,",
    "",
    `I would like a free consultation and detailed estimate.`,
    `Type of service: ${selectedName}`,
    "Project address: ",
    "Phone: ",
    "",
    "Project description:",
    "",
    "Thank you.",
  ].join("\n");

  return (
    <div className="contact-channels">
      <h2>Contact us now</h2>
      <p>Call, text, or email with the type of service you need.</p>

      <div className="channel-actions">
        <a href={telHref} className="btn btn-primary">
          <Icon name="telephone" />
          Call {site.phone.display}
        </a>
        <a href={smsHref(smsBody)} className="btn btn-outline">
          <Icon name="chat-dots" />
          Send Text Message
        </a>
      </div>

      <div className="email-service panel-inset">
        <label htmlFor="quick-service">Email us about a service</label>
        <select
          id="quick-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="">Select a type of service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
          <option value="other">Something else</option>
        </select>
        {site.email ? (
          <a
            className={`btn btn-dark${service ? "" : " is-disabled"}`}
            href={service ? mailHref(emailSubject, emailBody) : undefined}
            aria-disabled={!service}
            onClick={(e) => {
              if (!service) e.preventDefault();
            }}
          >
            <Icon name="envelope" />
            Send Email — {selectedName === "Home Improvement" ? "choose a service" : selectedName}
          </a>
        ) : (
          <p className="form-hint">Add the business email in site settings to enable this button.</p>
        )}
        {site.email && (
          <p className="form-hint">
            Opens your email app with{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> and the service already filled in.
          </p>
        )}
      </div>

      <ul className="contact-facts">
        <li>
          <Icon name="telephone" />
          <a href={telHref}>{site.phone.display}</a>
        </li>
        {site.email && (
          <li>
            <Icon name="envelope" />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
        )}
        <li>
          <Icon name="geo-alt" />
          <span>
            {site.locationLabel}
          </span>
        </li>
        {site.social.instagram.url && (
          <li>
            <Icon name="instagram" />
            <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer">
              {site.social.instagram.handle}
            </a>
          </li>
        )}
        {site.social.facebook.url && (
          <li>
            <Icon name="facebook" />
            <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer">
              {site.social.facebook.handle}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
