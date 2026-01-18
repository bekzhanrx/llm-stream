import { useState, useEffect } from "react";
import { FileLoader } from "./components/FileLoader";
import { PlaybackControls } from "./components/PlaybackControls";
import { StatusIndicator } from "./components/StatusIndicator";
import { StreamingOutput } from "./components/StreamingOutput";
import { VegaChartPreview } from "./components/VegaChartPreview";
import { useStreamPlayer } from "./hooks/useStreamPlayer";
import { useVegaExtractor } from "./hooks/useVegaExtractor";
import { parseJsonl } from "./utils/parseJsonl";
import type { StreamEvent } from "./types/stream";
import "./App.css";

function App() {
  const [events, setEvents] = useState<StreamEvent[]>([]);
  const [delay, setDelay] = useState(100);

  const { text, status, errorMessage, currentIndex, play, stop, reset, setDelay: updateDelay } =
    useStreamPlayer(events, { delay });

  const { rawSpec, parsedSpec, validation } = useVegaExtractor(text);

  useEffect(() => {
    updateDelay(delay);
  }, [delay, updateDelay]);

  const handleFileLoad = (content: string) => {
    const parsed = parseJsonl(content);
    setEvents(parsed);
    reset();
  };

  const handleDelayChange = (newDelay: number) => {
    setDelay(newDelay);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Explore</h1>
        <StatusIndicator
          status={status}
          errorMessage={errorMessage}
          progress={events.length > 0 ? { current: currentIndex, total: events.length } : undefined}
        />
      </header>

      <div className="controls">
        <FileLoader onLoad={handleFileLoad} disabled={status === "streaming"} />
        <PlaybackControls
          status={status}
          onPlay={play}
          onStop={stop}
          onReset={reset}
          delay={delay}
          onDelayChange={handleDelayChange}
          disabled={events.length === 0}
        />
      </div>

      <main className="main-content">
        <section className="output-section">
          <h2>Streaming Output</h2>
          <StreamingOutput text={text} />
        </section>

        <section className="chart-section">
          <VegaChartPreview
            spec={parsedSpec}
            isValid={validation.isValid}
            errors={validation.errors}
            rawSpec={rawSpec}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
