export type TokenEvent = {
  event: "token";
  data: { delta: string };
};

export type DoneEvent = {
  event: "done";
  data: unknown;
};

export type ErrorEvent = {
  event: "error";
  data: { message: string };
};

export type StreamEvent = TokenEvent | DoneEvent | ErrorEvent;

export type StreamStatus = "idle" | "streaming" | "done" | "error";
