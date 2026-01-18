import { useEffect, useRef, useState } from "react";
import embed, { type VisualizationSpec } from "vega-embed";

interface VegaChartPreviewProps {
  spec: object | null;
  isValid: boolean;
  errors: string[];
  rawSpec: string | null;
}

const CHART_DATA = [
  { region: "Almaty", revenue: 120 },
  { region: "Astana", revenue: 90 },
  { region: "Shymkent", revenue: 70 },
];

export function VegaChartPreview({ spec, isValid, errors, rawSpec }: VegaChartPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !spec || !isValid) return;

    const fullSpec = {
      $schema: "https://vega.github.io/schema/vega-lite/v5.json",
      width: "container",
      height: 300,
      autosize: { type: "fit", contains: "padding" },
      data: { values: CHART_DATA },
      ...spec,
    } as VisualizationSpec;

    embed(containerRef.current, fullSpec, {
      actions: false,
      theme: "dark",
    }).catch((err) => {
      console.error("Ошибка рендера Vega:", err);
    });

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [spec, isValid]);

  const handleCopy = async () => {
    if (rawSpec) {
      await navigator.clipboard.writeText(rawSpec);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!spec) {
    return (
      <div className="vega-preview">
        <h3>Vega Chart Preview</h3>
        <div className="vega-placeholder">
          Waiting for Vega-Lite spec in the stream...
        </div>
      </div>
    );
  }

  if (!isValid) {
    return (
      <div className="vega-preview">
        <h3>Vega Chart Preview</h3>
        <div className="vega-error">
          <strong>Validation errors:</strong>
          <ul>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="vega-preview">
      <div className="vega-header">
        <h3>Vega Chart Preview</h3>
        <button onClick={handleCopy} className="btn btn-small">
          {copied ? "Copied!" : "Copy Spec"}
        </button>
      </div>
      <div ref={containerRef} className="vega-container" />
    </div>
  );
}
