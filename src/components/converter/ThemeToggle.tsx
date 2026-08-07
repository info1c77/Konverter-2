import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export const ThemeToggle = ({ isDark, onToggle }: ThemeToggleProps) => (
  <Button
    variant="outline"
    size="icon"
    onClick={onToggle}
    aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
    title={isDark ? "Светлая тема" : "Тёмная тема"}
  >
    {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
  </Button>
);
