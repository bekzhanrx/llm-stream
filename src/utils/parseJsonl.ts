import type { StreamEvent } from "../types/stream";

export function parseJsonl(content: string): StreamEvent[] {
  const lines = content.trim().split("\n");
  const events: StreamEvent[] = [];

  for (const line of lines) {
    if (!line.trim()) continue;

    try {
      const parsed = JSON.parse(line);
      if (parsed.event && parsed.data !== undefined) {
        events.push(parsed as StreamEvent);
      }
    } catch {
      console.warn("Ошибка парсинга строки:", line);
    }
  }

  return events;
}
