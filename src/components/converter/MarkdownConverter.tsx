import { useState, useCallback, useEffect } from "react";
import { ConverterHeader } from "./ConverterHeader";
import { ConverterToolbar } from "./ConverterToolbar";
import { OutputTabs } from "./OutputTabs";
import { ActionBar } from "./ActionBar";

const STORAGE_KEY = "md-converter:markdown";
const THEME_KEY = "md-converter:theme";

export const MarkdownConverter = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark";
  });
  const [markdown, setMarkdown] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const id = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, markdown);
    }, 300);
    return () => clearTimeout(id);
  }, [markdown]);

  const handleToggleTheme = useCallback(() => setIsDark((v) => !v), []);
  const handleClear = useCallback(() => setMarkdown(""), []);
  const handleLoadSample = useCallback(() => {
    setMarkdown(`# Заголовок документа

## Введение

Это пример Markdown документа. **Отредактируйте** текст в редакторе слева, и предпросмотр обновится автоматически.

## Списки

### Маркированный
- Первый пункт
- Второй пункт
  - Вложенный пункт
  - Ещё один

### Нумерованный
1. Шаг один
2. Шаг два
3. Шаг три

## Таблица

| Параметр | Значение | Описание |
|----------|----------|----------|
| Скорость | Высокая | До 100 Мбит/с |
| Объём    | 1 ТБ     | Хранилище |

## Код

\`\`\`python
def hello():
    print("Привет, мир!")
\`\`\`

## Цитата

> Хороший код — это лучшая документация.

## Акценты

*Курсив*, **жирный**, ~~зачёркнутый~~, \`инлайн код\`.

[Ссылка на сайт](https://example.com)
`);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ConverterHeader isDark={isDark} onToggleTheme={handleToggleTheme} />
      <ConverterToolbar
        onContentChange={setMarkdown}
        onClear={handleClear}
        onLoadSample={handleLoadSample}
      />
      <main className="flex-1">
        <OutputTabs markdown={markdown} isDark={isDark} onMarkdownChange={setMarkdown} />
      </main>
      <ActionBar markdown={markdown} isDark={isDark} />
    </div>
  );
};
