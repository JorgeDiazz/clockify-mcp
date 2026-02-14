/**
 * Clockify API Client
 * Centralized HTTP client for Clockify API v1
 */

const CLOCKIFY_API_BASE = "https://api.clockify.me/api/v1";
export const CLOCKIFY_REPORTS_BASE = "https://reports.api.clockify.me/v1";

const REQUEST_TIMEOUT_MS = 30_000;
const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY_MS = 1_000;
const RETRYABLE_STATUS_CODES = new Set([429, 502, 503, 504]);

/** Rate limiter: token bucket at ~40 req/sec (below Clockify's 50 req/sec limit) */
const RATE_LIMIT_MAX_TOKENS = 40;
const RATE_LIMIT_REFILL_RATE = 40; // tokens per second

let rateLimitTokens = RATE_LIMIT_MAX_TOKENS;
let rateLimitLastRefill = Date.now();

function refillTokens(): void {
  const now = Date.now();
  const elapsed = (now - rateLimitLastRefill) / 1_000;
  rateLimitTokens = Math.min(
    RATE_LIMIT_MAX_TOKENS,
    rateLimitTokens + elapsed * RATE_LIMIT_REFILL_RATE,
  );
  rateLimitLastRefill = now;
}

async function acquireToken(): Promise<void> {
  refillTokens();
  if (rateLimitTokens >= 1) {
    rateLimitTokens -= 1;
    return;
  }
  // Wait until a token is available
  const waitMs = ((1 - rateLimitTokens) / RATE_LIMIT_REFILL_RATE) * 1_000;
  await new Promise((resolve) => setTimeout(resolve, Math.ceil(waitMs)));
  refillTokens();
  rateLimitTokens -= 1;
}

const INVALID_ID_PATTERN = /[/\\?#&]|\.\./;

/**
 * Validates a path parameter to prevent path traversal / injection.
 * Clockify IDs are typically 24-char hex strings.
 */
export function validateId(value: string, paramName: string): void {
  if (!value || INVALID_ID_PATTERN.test(value)) {
    throw new Error(
      `Invalid ${paramName}: contains forbidden characters (/, \\, .., ?, #, &)`,
    );
  }
}

/**
 * Validates the endpoint path to prevent path traversal injection.
 * Checks each segment between slashes for forbidden patterns.
 */
function validateEndpointPath(endpoint: string): void {
  // Split on '?' to only validate the path, not query parameters
  const pathPart = endpoint.split("?")[0];
  const segments = pathPart.split("/").filter(Boolean);
  for (const segment of segments) {
    if (segment === ".." || segment === ".") {
      throw new Error(
        `Invalid API path: path traversal detected in "${endpoint}"`,
      );
    }
    if (/[\\]/.test(segment)) {
      throw new Error(`Invalid API path: forbidden character in "${endpoint}"`);
    }
  }
}

export interface ClockifyConfig {
  apiKey: string;
}

let config: ClockifyConfig | null = null;

export function initializeClient(apiKey: string): void {
  config = { apiKey };
}

export function getConfig(): ClockifyConfig {
  if (!config) {
    throw new Error(
      "Clockify API client not initialized. CLOCKIFY_API_KEY is required.",
    );
  }
  return config;
}

/**
 * Makes an authenticated request to the Clockify API
 * Includes timeout (30s), automatic retry with exponential backoff for
 * transient failures (429, 502, 503, 504), and client-side rate limiting.
 */
export async function clockifyFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  baseUrl: string = CLOCKIFY_API_BASE,
): Promise<T> {
  const { apiKey } = getConfig();

  // Validate endpoint path segments to prevent path traversal
  validateEndpointPath(endpoint);

  const url = `${baseUrl}${endpoint}`;
  const headers = {
    ...options.headers,
    "X-Api-Key": apiKey,
    "Content-Type": "application/json",
  };

  let lastError: Error | undefined;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    await acquireToken();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: controller.signal,
      });

      if (!response.ok) {
        if (
          RETRYABLE_STATUS_CODES.has(response.status) &&
          attempt < MAX_RETRIES - 1
        ) {
          const retryAfter = response.headers.get("Retry-After");
          const delayMs = retryAfter
            ? parseRetryAfter(retryAfter)
            : INITIAL_RETRY_DELAY_MS * Math.pow(2, attempt);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }

        const errorText = await response.text();
        throw new Error(
          `Clockify API error (${response.status}): ${errorText || response.statusText}`,
        );
      }

      // Handle 204 No Content responses
      if (response.status === 204) {
        return {} as T;
      }

      return response.json() as Promise<T>;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        lastError = new Error(
          `Clockify API request timed out after ${REQUEST_TIMEOUT_MS}ms: ${url}`,
        );
        if (attempt < MAX_RETRIES - 1) {
          await new Promise((resolve) =>
            setTimeout(resolve, INITIAL_RETRY_DELAY_MS * Math.pow(2, attempt)),
          );
          continue;
        }
      } else {
        throw error;
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  throw (
    lastError ??
    new Error(
      `Clockify API request failed after ${MAX_RETRIES} retries: ${url}`,
    )
  );
}

function parseRetryAfter(value: string): number {
  const seconds = Number(value);
  if (!Number.isNaN(seconds)) {
    return seconds * 1_000;
  }
  // Try parsing as HTTP date
  const date = Date.parse(value);
  if (!Number.isNaN(date)) {
    return Math.max(0, date - Date.now());
  }
  return INITIAL_RETRY_DELAY_MS;
}
