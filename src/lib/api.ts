const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export class ApiError extends Error {
  public status: number;

  constructor(status: number, message: string) {
    super(message);

    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body != null && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = `API 요청 실패 (${response.status})`;

    try {
      const error: unknown = await response.json();

      if (typeof error === "object" && error !== null) {
        if ("message" in error) {
          const errorMessage = error.message;

          if (typeof errorMessage === "string") {
            message = errorMessage;
          } else if (Array.isArray(errorMessage)) {
            const messages = errorMessage.filter(
              (value): value is string => typeof value === "string",
            );

            if (messages.length > 0) {
              message = messages.join(", ");
            }
          }
        }
      }
    } catch {
      // JSON 형식의 오류 응답이 아니면 기본 메시지 유지
    }

    throw new ApiError(response.status, message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();

  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}
