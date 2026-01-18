import type { StreamStatus } from "../types/stream";

interface PlaybackControlsProps {
  status: StreamStatus;
  onPlay: () => void;
  onStop: () => void;
  onReset: () => void;
  delay: number;
  onDelayChange: (delay: number) => void;
  disabled?: boolean;
}

export function PlaybackControls({
  status,
  onPlay,
  onStop,
  onReset,
  delay,
  onDelayChange,
  disabled,
}: PlaybackControlsProps) {
  const isPlaying = status === "streaming";

  return (
    <div className="playback-controls">
      <div className="btn-group">
        {!isPlaying ? (
          <button
            onClick={onPlay}
            disabled={disabled || status === "done"}
            className="btn btn-success"
          >
            Play
          </button>
        ) : (
          <button onClick={onStop} className="btn btn-warning">
            Stop
          </button>
        )}
        <button onClick={onReset} disabled={status === "idle"} className="btn">
          Reset
        </button>
      </div>

      <div className="speed-control">
        <label>
          Speed: {delay}ms
          <input
            type="range"
            min="20"
            max="300"
            value={delay}
            onChange={(e) => onDelayChange(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
