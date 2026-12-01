import { apiFetch } from "@/lib/api-client";
import type { Service } from "./service";

export async function listServicesCached(): Promise<Service[]> {
  try {
    const data = await apiFetch<Service[]>("/api/cms/services?published=true");
    console.log("[services] OK", data.length, "URL=", process.env.NEXT_PUBLIC_API_URL);
    return data;
  } catch (err) {
    console.error("[services] FAILED", err, "URL=", process.env.NEXT_PUBLIC_API_URL);
    return [];
  }
}