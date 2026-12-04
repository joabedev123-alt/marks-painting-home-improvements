import "server-only";
import type { EstimateValues } from "./estimate";

type Delivery =
  | { type: "resend"; key: string; to: string; from: string }
  | { type: "webhook"; url: string };

function getDelivery(): Delivery | null {
  const { RESEND_API_KEY, ESTIMATE_TO_EMAIL, ESTIMATE_FROM_EMAIL, ESTIMATE_WEBHOOK_URL } = process.env;
  if (RESEND_API_KEY && ESTIMATE_TO_EMAIL && ESTIMATE_FROM_EMAIL) {
    return { type: "resend", key: RESEND_API_KEY, to: ESTIMATE_TO_EMAIL, from: ESTIMATE_FROM_EMAIL };
  }
  if (ESTIMATE_WEBHOOK_URL) return { type: "webhook", url: ESTIMATE_WEBHOOK_URL };
  return null;
}

export const isDeliveryConfigured = () => getDelivery() !== null;

/** Resolves only when the provider accepted the request. Throws otherwise. */
export async function deliverEstimate(values: EstimateValues, serviceName: string) {
  const delivery = getDelivery();
  if (!delivery) throw new Error("Estimate delivery is not configured.");

  const signal = AbortSignal.timeout(10_000);
  const response =
    delivery.type === "webhook"
      ? await fetch(delivery.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, serviceName, submittedAt: new Date().toISOString() }),
          signal,
        })
      : await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${delivery.key}` },
          body: JSON.stringify({
            from: delivery.from,
            to: [delivery.to],
            ...(values.email && { reply_to: values.email }),
            subject: `Estimate request: ${serviceName} (${values.city}, CT ${values.zip})`,
            text: [
              `Name: ${values.name}`,
              `Phone: ${values.phone || "-"}`,
              `Email: ${values.email || "-"}`,
              `Address: ${values.address}`,
              `City: ${values.city}`,
              `State: CT (Connecticut only)`,
              `ZIP code: ${values.zip}`,
              `Service: ${serviceName}`,
              "",
              values.description,
            ].join("\n"),
          }),
          signal,
        });

  if (!response.ok) throw new Error(`Estimate delivery failed with status ${response.status}.`);
}
