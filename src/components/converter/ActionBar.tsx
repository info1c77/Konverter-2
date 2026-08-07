import { Copy, Download, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { convertMarkdownToHtml, formatHtml, generateFullHtmlDocument, copyToClipboard, downloadFile } from "@/lib/markdown-utils";
import { toast } from "@/hooks/use-toast";

interface ActionBarProps {
  markdown: string;
  isDark: boolean;
}

export const ActionBar = ({ markdown, isDark }: ActionBarProps) => {
  const [copied, setCopied] = useState(false);

  const sourceCode = (() => {
    const bodyHtml = convertMarkdownToHtml(markdown);
    if (!bodyHtml) return "";
    return generateFullHtmlDocument(formatHtml(bodyHtml), isDark);
  })();

  const handleCopy = async () => {
    if (!sourceCode) return;
    const ok = await copyToClipboard(sourceCode);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "HTML скопирован в буфер обмена" });
    } else {
      toast({ title: "Не удалось скопировать", variant: "destructive" });
    }
  };

  const handleDownload = () => {
    if (!sourceCode) return;
    downloadFile(sourceCode, "document.html");
    toast({ title: "HTML файл скачан" });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-t bg-muted/30 p-3">
      <Button size="sm" onClick={handleCopy} disabled={!sourceCode}>
        {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
        {copied ? "Скопировано" : "Копировать HTML"}
      </Button>
      <Button size="sm" variant="outline" onClick={handleDownload} disabled={!sourceCode}>
        <Download className="mr-2 h-4 w-4" />
        Скачать HTML
      </Button>
    </div>
  );
};
