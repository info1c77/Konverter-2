import { useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { convertMarkdownToHtml } from "@/lib/markdown-utils";

interface PreviewPanelProps {
  markdown: string;
  isDark: boolean;
}

export const PreviewPanel = ({ markdown, isDark }: PreviewPanelProps) => {
  const html = useMemo(() => convertMarkdownToHtml(markdown), [markdown]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b bg-muted/30 px-4 py-2.5">
        <h3 className="text-sm font-semibold">Предпросмотр (Bootstrap)</h3>
      </div>
      <ScrollArea className="flex-1">
        <div
          className="p-4"
          data-bs-theme={isDark ? "dark" : undefined}
        >
          {html ? (
            <div
              className="bootstrap-preview"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <div className="flex h-64 items-center justify-center text-center text-muted-foreground">
              <div>
                <p className="text-sm">Предпросмотр появится здесь</p>
                <p className="mt-1 text-xs">Введите Markdown текст в редакторе</p>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
