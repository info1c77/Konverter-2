import { Textarea } from "@/components/ui/textarea";
import { getMarkdownStats } from "@/lib/markdown-utils";

interface EditorPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export const EditorPanel = ({ value, onChange }: EditorPanelProps) => {
  const stats = getMarkdownStats(value);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b bg-muted/30 px-4 py-2.5">
        <h3 className="text-sm font-semibold">Редактор Markdown</h3>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Введите или вставьте Markdown текст здесь..."
        className="flex-1 resize-none rounded-none border-0 font-mono text-sm leading-relaxed focus-visible:ring-0"
        spellCheck={false}
      />
      <div className="flex items-center gap-4 border-t bg-muted/30 px-4 py-2 text-xs text-muted-foreground">
        <span>Строк: {stats.lines}</span>
        <span>Слов: {stats.words}</span>
        <span>Символов: {stats.chars}</span>
      </div>
    </div>
  );
};
