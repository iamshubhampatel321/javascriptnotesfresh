import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { ModuleSection } from './components/ModuleSection';
import { ThemeToggle } from './components/ThemeToggle';
import { javascriptData } from './data/javascriptData';
import { BookOpen, Sparkles } from 'lucide-react';

export default function App() {
  const [activeModule, setActiveModule] = useState(0);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 transition-colors duration-300">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/10 dark:bg-black/20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-2 rounded-xl">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white flex items-center gap-2">
                  JavaScript for Kids
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                </h1>
                <p className="text-xs text-purple-300">Learn coding like a superhero! 🚀</p>
              </div>
            </div>
            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
        </header>

        <div className="flex max-w-7xl mx-auto">
          {/* Sidebar Navigation */}
          <Navigation
            modules={javascriptData}
            activeModule={activeModule}
            setActiveModule={setActiveModule}
          />

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-y-auto">
            <ModuleSection module={javascriptData[activeModule]} />
          </main>
        </div>
      </div>
    </div>
  );
}
