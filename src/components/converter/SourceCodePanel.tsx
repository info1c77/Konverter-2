import { useMemo } from "react";
import { Copy, Download, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { convertMarkdownToHtml, formatHtml, generateFullHtmlDocument, copyToClipboard, downloadFile } from "@/lib/markdown-utils";
import { toast } from "@/hooks/use-toast";

interface SourceCodePanelProps {
  markdown: string;
  isDark: boolean;
}

export const SourceCodePanel = ({ markdown, isDark }: SourceCodePanelProps) => {
  const [copied, setCopied] = useState(false);

  const sourceCode = useMemo(() => {
    const bodyHtml = convertMarkdownToHtml(markdown);
    if (!bodyHtml) return "";
    return generateFullHtmlDocument(formatHtml(bodyHtml), isDark);
  }, [markdown, isDark]);

  const handleCopy = async () => {
    if (!sourceCode) return;
    const ok = await copyToClipboard(sourceCode);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "Скопировано в буфер обмена" });
    } else {
      toast({ title: "Не удалось скопировать", variant: "destructive" });
    }
  };

  const handleDownload = () => {
    if (!sourceCode) return;
    downloadFile(sourceCode, "document.html");
    toast({ title: "Файл скачан" });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-2.5">
        <h3 className="text-sm font-semibold">Исходный HTML код</h3>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={handleCopy} disabled={!sourceCode}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Скопировано" : "Копировать"}
          </Button>
          <Button size="sm" variant="outline" onClick={handleDownload} disabled={!sourceCode}>
            <Download className="mr-2 h-4 w-4" />
            Скачать
          </Button>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <pre className="m-0 p-4 text-xs leading-relaxed">
          <code className="font-mono">{sourceCode || "HTML код появится здесь после ввода Markdown"}</code>
        </pre>
      </ScrollArea>
    </div>
  );
};
