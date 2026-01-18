import { useRef } from "react";

interface FileLoaderProps {
  onLoad: (content: string) => void;
  disabled?: boolean;
}

export function FileLoader({ onLoad, disabled }: FileLoaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === "string") {
        onLoad(content);
      }
    };
    reader.readAsText(file);

    // Сбрасываем input, чтобы можно было загрузить тот же файл снова
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".jsonl"
        onChange={handleChange}
        style={{ display: "none" }}
      />
      <button onClick={handleClick} disabled={disabled} className="btn btn-primary">
        Load dump
      </button>
    </>
  );
}
