import { useState, useRef, useCallback } from "react";
import type { StreamEvent, StreamStatus } from "../types/stream";

interface UseStreamPlayerOptions {
  delay?: number;
}

interface UseStreamPlayerResult {
  text: string;
  status: StreamStatus;
  errorMessage: string | null;
  currentIndex: number;
  play: () => void;
  stop: () => void;
  reset: () => void;
  setDelay: (delay: number) => void;
}

export function useStreamPlayer(
  events: StreamEvent[],
  options: UseStreamPlayerOptions = {}
): UseStreamPlayerResult {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [delay, setDelayState] = useState(options.delay ?? 100);

  const timerRef = useRef<number | null>(null);
  const indexRef = useRef(0);
  const textRef = useRef("");

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const processNextEvent = useCallback(() => {
    if (indexRef.current >= events.length) {
      setStatus("done");
      return;
    }

    const event = events[indexRef.current];

    if (event.event === "token") {
      textRef.current += event.data.delta;
      setText(textRef.current);
    } else if (event.event === "error") {
      setStatus("error");
      setErrorMessage(event.data.message);
      return;
    } else if (event.event === "done") {
      setStatus("done");
      indexRef.current++;
      setCurrentIndex(indexRef.current);
      return;
    }

    indexRef.current++;
    setCurrentIndex(indexRef.current);

    timerRef.current = window.setTimeout(processNextEvent, delay);
  }, [events, delay]);

  const play = useCallback(() => {
    if (events.length === 0) return;
    if (status === "streaming") return;

    setStatus("streaming");
    processNextEvent();
  }, [events, status, processNextEvent]);

  const stop = useCallback(() => {
    clearTimer();
    if (status === "streaming") {
      setStatus("idle");
    }
  }, [clearTimer, status]);

  const reset = useCallback(() => {
    clearTimer();
    indexRef.current = 0;
    textRef.current = "";
    setText("");
    setStatus("idle");
    setErrorMessage(null);
    setCurrentIndex(0);
  }, [clearTimer]);

  const setDelay = useCallback((newDelay: number) => {
    setDelayState(newDelay);
  }, []);

  return {
    text,
    status,
    errorMessage,
    currentIndex,
    play,
    stop,
    reset,
    setDelay,
  };
}
