import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import json from "react-syntax-highlighter/dist/esm/languages/hljs/json";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

SyntaxHighlighter.registerLanguage("json", json);

interface StreamingOutputProps {
  text: string;
}

interface TextSegment {
  type: "text" | "json";
  content: string;
}

function parseTextWithJson(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /```(?:json)?\s*([\s\S]*?)```/g;

  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    // Добавляем текст перед JSON блоком
    if (match.index > lastIndex) {
      segments.push({
        type: "text",
        content: text.slice(lastIndex, match.index),
      });
    }

    // Добавляем JSON блок
    segments.push({
      type: "json",
      content: match[1].trim(),
    });

    lastIndex = regex.lastIndex;
  }

  // Добавляем оставшийся текст
  if (lastIndex < text.length) {
    segments.push({
      type: "text",
      content: text.slice(lastIndex),
    });
  }

  return segments;
}

export function StreamingOutput({ text }: StreamingOutputProps) {
  if (!text) {
    return (
      <div className="streaming-output">
        <div className="streaming-output-placeholder">
          Load a .jsonl file and press Play to start streaming
        </div>
      </div>
    );
  }

  const segments = parseTextWithJson(text);

  return (
    <div className="streaming-output">
      {segments.map((segment, index) =>
        segment.type === "json" ? (
          <SyntaxHighlighter
            key={index}
            language="json"
            style={atomOneDark}
            customStyle={{
              borderRadius: "8px",
              padding: "16px",
              margin: "8px 0",
            }}
          >
            {segment.content}
          </SyntaxHighlighter>
        ) : (
          <span key={index} className="text-segment">
            {segment.content}
          </span>
        )
      )}
      <span className="cursor" />
    </div>
  );
}
