import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function ThemeToggle({ darkMode, setDarkMode }: ThemeToggleProps) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="relative w-16 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-105"
    >
      <div
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-gradient-to-br transition-all duration-300 flex items-center justify-center ${
          darkMode
            ? 'translate-x-0 from-purple-500 to-pink-500'
            : 'translate-x-8 from-yellow-400 to-orange-500'
        }`}
      >
        {darkMode ? (
          <Moon className="w-4 h-4 text-white" />
        ) : (
          <Sun className="w-4 h-4 text-white" />
        )}
      </div>
    </button>
  );
}
