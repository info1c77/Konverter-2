import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EditorPanel } from "./EditorPanel";
import { PreviewPanel } from "./PreviewPanel";
import { SourceCodePanel } from "./SourceCodePanel";

interface OutputTabsProps {
  markdown: string;
  isDark: boolean;
  onMarkdownChange: (value: string) => void;
}

export const OutputTabs = ({ markdown, isDark, onMarkdownChange }: OutputTabsProps) => (
  <Tabs defaultValue="editor" className="flex h-full flex-col">
    <div className="border-b bg-muted/30 px-3 pt-3">
      <TabsList className="grid w-full max-w-md grid-cols-3">
        <TabsTrigger value="editor">Редактор</TabsTrigger>
        <TabsTrigger value="preview">Предпросмотр</TabsTrigger>
        <TabsTrigger value="source">HTML код</TabsTrigger>
      </TabsList>
    </div>
    <TabsContent value="editor" className="mt-0 flex-1 overflow-hidden">
      <EditorPanel value={markdown} onChange={onMarkdownChange} />
    </TabsContent>
    <TabsContent value="preview" className="mt-0 flex-1 overflow-hidden">
      <PreviewPanel markdown={markdown} isDark={isDark} />
    </TabsContent>
    <TabsContent value="source" className="mt-0 flex-1 overflow-hidden">
      <SourceCodePanel markdown={markdown} isDark={isDark} />
    </TabsContent>
  </Tabs>
);
