export interface VegaSpec {
  mark?: string | { type: string };
  encoding?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateVegaSpec(spec: unknown): ValidationResult {
  const errors: string[] = [];

  if (!spec || typeof spec !== "object") {
    return { isValid: false, errors: ["Spec не является объектом"] };
  }

  const vegaSpec = spec as VegaSpec;

  // Проверяем наличие mark
  if (!vegaSpec.mark) {
    errors.push("Отсутствует свойство 'mark'");
  }

  // Проверяем наличие encoding
  if (!vegaSpec.encoding) {
    errors.push("Отсутствует свойство 'encoding'");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
