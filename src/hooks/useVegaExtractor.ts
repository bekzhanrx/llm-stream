import { useMemo } from "react";
import { extractVegaSpec, parseVegaSpec } from "../utils/extractVegaSpec";
import { validateVegaSpec } from "../utils/vegaValidator";
import type { ValidationResult } from "../utils/vegaValidator";

interface UseVegaExtractorResult {
  rawSpec: string | null;
  parsedSpec: object | null;
  validation: ValidationResult;
  isComplete: boolean;
}

export function useVegaExtractor(text: string): UseVegaExtractorResult {
  return useMemo(() => {
    const rawSpec = extractVegaSpec(text);

    if (!rawSpec) {
      return {
        rawSpec: null,
        parsedSpec: null,
        validation: { isValid: false, errors: ["JSON блок не найден"] },
        isComplete: false,
      };
    }

    const parsedSpec = parseVegaSpec(rawSpec);

    if (!parsedSpec) {
      return {
        rawSpec,
        parsedSpec: null,
        validation: { isValid: false, errors: ["Некорректный JSON"] },
        isComplete: false,
      };
    }

    const validation = validateVegaSpec(parsedSpec);

    return {
      rawSpec,
      parsedSpec,
      validation,
      isComplete: validation.isValid,
    };
  }, [text]);
}
