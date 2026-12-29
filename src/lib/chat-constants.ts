export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mitermo-chat";
export const OPEN_CHAT_EVENT = "mitermo-open-chat";

export function dispatchOpenChat(prompt?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}
