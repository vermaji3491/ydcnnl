const apiBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const requestTimeoutMs = 15000;

export const apiUrl = (path) =>
  `${apiBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;

export async function apiFetch(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), requestTimeoutMs);
  const forwardAbort = () => controller.abort(options.signal.reason);

  if (options.signal?.aborted) {
    forwardAbort();
  } else {
    options.signal?.addEventListener("abort", forwardAbort, { once: true });
  }

  try {
    const response = await fetch(apiUrl(path), {
      ...options,
      signal: controller.signal,
    });
    let result = null;

    if (response.status !== 204) {
      try {
        result = await response.json();
      } catch {
        if (response.ok) {
          throw new Error("The server returned an invalid response.");
        }
      }
    }

    if (!response.ok) {
      const message =
        typeof result?.message === "string" && result.message.trim()
          ? result.message
          : "The request could not be completed.";
      const error = new Error(message);
      error.status = response.status;
      if (Array.isArray(result?.errors)) {
        error.details = result.errors;
      }
      throw error;
    }

    return result;
  } catch (error) {
    if (controller.signal.aborted && !options.signal?.aborted) {
      throw new Error("The request timed out. Please try again.");
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
    options.signal?.removeEventListener("abort", forwardAbort);
  }
}