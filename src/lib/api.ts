export interface ApiSubmissionResponse {
  ok: boolean;
  mode: "demo-fallback" | "live-api";
  referenceId: string;
  message: string;
  submittedAt: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

/**
 * Submits form payloads to a configured backend endpoint if NEXT_PUBLIC_API_BASE_URL is set,
 * otherwise executes a safe, transparent demonstration fallback without claiming live persistence.
 */
export async function submitFormWithFallback<T extends Record<string, unknown>>(
  endpoint: string,
  payload: T
): Promise<ApiSubmissionResponse> {
  if (API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as Partial<ApiSubmissionResponse>;
      return {
        ok: true,
        mode: "live-api",
        referenceId: data.referenceId ?? `LIVE-${Date.now()}`,
        message: data.message ?? "Submission received.",
        submittedAt: new Date().toISOString(),
      };
    } catch {
      return {
        ok: false,
        mode: "live-api",
        referenceId: "",
        message: "Unable to reach the configured API endpoint. Please try again later.",
        submittedAt: new Date().toISOString(),
      };
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 350));
  return {
    ok: true,
    mode: "demo-fallback",
    referenceId: `DEMO-SUB-${Math.floor(100000 + Math.random() * 900000)}`,
    message:
      "Demonstration submission validated locally. In production, this adapter posts to HFHZ's secured backend API.",
    submittedAt: new Date().toISOString(),
  };
}
