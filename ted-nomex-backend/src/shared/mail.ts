// src/shared/mail.ts
import { env } from "./env.js";
import { logger } from "./logger.js";

type SendParams = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

export async function sendEmail(params: SendParams): Promise<void> {
  if (!env.APPS_SCRIPT_URL || !env.APPS_SCRIPT_TOKEN) {
    logger.info(`[EMAIL] to=${params.to} subject="${params.subject}"`);
    logger.debug(params.text ?? params.html);
    return;
  }

  const payload = JSON.stringify({
    token: env.APPS_SCRIPT_TOKEN,
    to: params.to,
    subject: params.subject,
    html: params.html,
  });

  let res = await fetch(env.APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    redirect: "manual",
  });

  // Apps Script returns 302 -> follow manually with GET
  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get("location");
    if (!location) {
      throw new Error(`Apps Script redirect missing Location header`);
    }
    res = await fetch(location, { method: "GET" });
  }

  const text = await res.text();
  let data: { ok?: boolean; error?: string } = {};
  try {
    data = JSON.parse(text);
  } catch {
    logger.error("Apps Script non-JSON response", text.slice(0, 300));
    throw new Error(`Apps Script returned non-JSON: ${res.status}`);
  }

  if (!data.ok) {
    logger.error("Apps Script error", data.error);
    throw new Error(`Failed to send email: ${data.error}`);
  }

  logger.info(`Email sent to ${params.to}: ${params.subject}`);
}
