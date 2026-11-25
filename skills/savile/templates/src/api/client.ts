// ─── API client — the one way the app talks to the server ────────────────────
//
// Only the feature services (features/*/<feature>Api.ts) call `request`.
// Components and hooks never call fetch or this file directly, so the base URL,
// auth header, error shape and any retry policy live in exactly one place.
//
// Swap the body for axios if the project prefers it; keep the signature.

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

/** An HTTP failure with the server's message, ready to show in ErrorState. */
export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  // Fields assigned explicitly rather than as constructor parameter properties,
  // which `erasableSyntaxOnly` (on in Vite's TypeScript template) rejects.
  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

type Query = Record<string, string | number | boolean | null | undefined>;

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  query?: Query;
  body?: unknown;
  signal?: AbortSignal;
}

/** Where the access token comes from — set by the auth store at sign-in. Keep it in memory, not localStorage. */
let getToken: () => string | null = () => null;
export function setTokenSource(source: () => string | null) {
  getToken = source;
}

function buildUrl(path: string, query?: Query): string {
  const url = new URL(`${BASE_URL}${path}`, window.location.origin);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== null && value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }
  return url.toString();
}

/** What a status means to a user, for when the server sends no message of its own. */
function plainMessage(status: number): string {
  if (status === 401) return "Your session has ended. Sign in again.";
  if (status === 403) return "You do not have access to this.";
  if (status === 404) return "This could not be found. It may have been moved or deleted.";
  if (status === 409) return "Someone else changed this in the meantime. Reload and try again.";
  if (status >= 500) return "The server had a problem. Try again in a moment.";
  return "The request could not be completed.";
}

function parse(text: string): unknown {
  try {
    return text ? JSON.parse(text) : undefined;
  } catch {
    return text;
  }
}

export async function request<T>(path: string, { method = "GET", query, body, signal }: RequestOptions = {}): Promise<T> {
  const token = getToken();
  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      signal,
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError(0, "The server could not be reached. Check your connection and try again.");
  }

  const data = parse(await response.text());
  if (!response.ok) {
    const detail = typeof data === "object" && data !== null ? (data as { message?: unknown; detail?: unknown }) : {};
    const serverMessage = [detail.message, detail.detail].find((m): m is string => typeof m === "string" && m.length > 0);
    throw new ApiError(response.status, serverMessage ?? plainMessage(response.status), data);
  }
  return data as T;
}

/** The shape every paged endpoint returns. */
export interface Page<T> {
  items: T[];
  total: number;
}
