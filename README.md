# AI Explore

Приложение для эмуляции SSE стриминга LLM ответов с рендерингом Vega-Lite графиков.

## Как запустить

```bash
npm install
npm run dev
```

Откройте http://localhost:5173 в браузере.

## Использование

1. Нажмите **Load dump** и выберите `.jsonl` файл (пример в `public/sample-dump.jsonl`)
2. Нажмите **Play** для запуска стриминга
3. Используйте слайдер **Speed** для регулировки скорости (20-300мс)
4. Нажмите **Stop** для паузы, **Reset** для сброса

## Обработка стриминга

### Эмуляция SSE
- Файл `.jsonl` парсится построчно (`parseJsonl.ts`)
- Каждое событие проигрывается с настраиваемой задержкой
- Хук `useStreamPlayer` управляет воспроизведением через `setTimeout`
- Поддерживаются события: `token`, `done`, `error`

### Извлечение Vega spec
- Текст сканируется на наличие JSON-блоков между ` ```json ` и ` ``` `
- JSON парсится с обработкой ошибок (try/catch)
- Валидация проверяет наличие обязательных полей `mark` и `encoding`
- При успешной валидации график рендерится через `vega-embed`

## Структура проекта

```
src/
├── components/     # UI компоненты
├── hooks/          # useStreamPlayer, useVegaExtractor
├── utils/          # parseJsonl, vegaValidator, extractVegaSpec
├── types/          # TypeScript типы
└── App.tsx         # Главный компонент
```

## Технологии

- React 19 + TypeScript
- Vite
- Vega-Lite + vega-embed
- react-syntax-highlighter (подсветка JSON)

## Бонусные фичи

- Копирование Vega spec в буфер обмена
- Регулировка скорости воспроизведения
- Подсветка синтаксиса JSON в выводе
