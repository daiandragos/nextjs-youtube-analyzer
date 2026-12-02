import { YouTubeApiError } from "@/lib/errors/youtube-api-error";

export async function youtubeFetch<T>(
  url: string | URL,
  revalidate?: number,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(
      url,
      revalidate !== undefined
        ? { next: { revalidate } }
        : { cache: "no-store" },
    );
  } catch {
    throw new YouTubeApiError(
      "Unable to connect to YouTube API",
      0,
      "networkError",
    );
  }

  let data;

  try {
    data = await response.json();
  } catch {
    throw new YouTubeApiError(
      "Invalid response from YouTube API",
      response.status,
      "invalidResponse",
    );
  }

  if (!response.ok) {
    throw new YouTubeApiError(
      data?.error?.message ?? "YouTube API request failed",
      response.status,
      data?.error?.errors?.[0]?.reason,
    );
  }

  return data as T;
}
