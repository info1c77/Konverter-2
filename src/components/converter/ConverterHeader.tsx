import { FileText, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

interface ConverterHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const ConverterHeader = ({ isDark, onToggleTheme }: ConverterHeaderProps) => (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
    <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight">MD → HTML</h1>
          <p className="text-xs text-muted-foreground">Конвертер Markdown в HTML</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden text-sm text-muted-foreground sm:inline">
          {isDark ? "Тёмная тема" : "Светлая тема"}
        </span>
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </div>
  </header>
);
