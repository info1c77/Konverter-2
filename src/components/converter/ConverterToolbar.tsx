import { useRef } from "react";
import { Upload, Trash2, FileDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { readFileContent } from "@/lib/markdown-utils";

interface ConverterToolbarProps {
  onContentChange: (content: string) => void;
  onClear: () => void;
  onLoadSample: () => void;
}

const SAMPLE_MARKDOWN = `# Добро пожаловать в конвертер Markdown!

## Возможности

- Загрузка и редактирование Markdown файлов
- Мгновенный предпросмотр с **Bootstrap** стилями
- Просмотр и копирование HTML кода
- Скачивание готового HTML документа
- Поддержка светлой и тёмной темы

## Пример форматирования

> Это блок цитаты. Используется для выделения важной информации.

### Таблица

| Колонка 1 | Колонка 2 | Колонка 3 |
|-----------|-----------|-----------|
| Ячейка 1  | Ячейка 2  | Ячейка 3  |
| Ячейка 4  | Ячейка 5  | Ячейка 6  |

### Код

\`\`\`javascript
function greet(name) {
  return \`Привет, \${name}!\`;
}
\`\`\`

### Ссылки и акценты

Используйте *курсив*, **жирный текст** и [ссылки](https://example.com).

[Кнопка-ссылка](https://example.com)
`;

export const ConverterToolbar = ({
  onContentChange,
  onClear,
  onLoadSample,
}: ConverterToolbarProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const content = await readFileContent(file);
    onContentChange(content);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-b bg-muted/30 p-3">
      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="mr-2 h-4 w-4" />
        Загрузить .md
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.txt"
        className="hidden"
        onChange={handleFileUpload}
      />
      <Button variant="outline" size="sm" onClick={onLoadSample}>
        <FileText className="mr-2 h-4 w-4" />
        Пример
      </Button>
      <Button variant="outline" size="sm" onClick={onClear}>
        <Trash2 className="mr-2 h-4 w-4" />
        Очистить
      </Button>
      <div className="ml-auto hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
        <FileDown className="h-4 w-4" />
        Поддержка GFM, таблиц, кода
      </div>
    </div>
  );
};
