import type { StreamStatus } from "../types/stream";

interface StatusIndicatorProps {
  status: StreamStatus;
  errorMessage?: string | null;
  progress?: { current: number; total: number };
}

const statusConfig: Record<StreamStatus, { label: string; className: string }> = {
  idle: { label: "Idle", className: "status-idle" },
  streaming: { label: "Streaming", className: "status-streaming" },
  done: { label: "Done", className: "status-done" },
  error: { label: "Error", className: "status-error" },
};

export function StatusIndicator({ status, errorMessage, progress }: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <div className={`status-indicator ${config.className}`}>
      <span className="status-dot" />
      <span className="status-label">{config.label}</span>
      {progress && (
        <span className="status-progress">
          ({progress.current}/{progress.total})
        </span>
      )}
      {errorMessage && <span className="status-error-message">{errorMessage}</span>}
    </div>
  );
}
