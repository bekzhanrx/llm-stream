export function extractVegaSpec(text: string): string | null {
  // Ищем JSON блок обёрнутый в ```json ... ``` или ``` ... ```
  const jsonBlockRegex = /```(?:json)?\s*([\s\S]*?)```/;
  const match = text.match(jsonBlockRegex);

  if (match && match[1]) {
    return match[1].trim();
  }

  return null;
}

export function parseVegaSpec(jsonString: string): object | null {
  try {
    return JSON.parse(jsonString);
  } catch {
    return null;
  }
}
