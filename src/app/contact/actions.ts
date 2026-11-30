"use server";

import { headers } from "next/headers";
import { getService, publishedServices } from "@/data/services";
import { site } from "@/data/site";
import { deliverEstimate } from "@/lib/delivery";
import { readValues, validateEstimate, type EstimateState } from "@/lib/estimate";

// Best-effort limit per server instance. Use the host's rate limiting for stronger protection.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function submitEstimate(_prev: EstimateState, formData: FormData): Promise<EstimateState> {
  const values = readValues(formData);
  const errors = validateEstimate(values, publishedServices.map((s) => s.slug));
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values, message: "Please correct the highlighted fields." };
  }

  const failed = (message: string): EstimateState => ({ status: "failed", errors: {}, values, message });
  const callUs = `Please call ${site.phone.display} instead.`;

  // Honeypot: humans never see this field.
  if (formData.get("company")) return failed(`We could not send your request. ${callUs}`);

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return failed(`Too many requests in a short time. ${callUs}`);

  try {
    await deliverEstimate(values, getService(values.service)?.name ?? "Something else");
  } catch (error) {
    // No personal data in logs.
    console.error("[estimate]", error instanceof Error ? error.message : "Unknown delivery error");
    return failed(`Your request was not sent. Try again in a moment, or call ${site.phone.display}.`);
  }

  return { status: "success", errors: {}, values };
}
