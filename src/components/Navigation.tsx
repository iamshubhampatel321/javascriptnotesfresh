import { ChevronRight } from 'lucide-react';

interface NavigationProps {
  modules: any[];
  activeModule: number;
  setActiveModule: (index: number) => void;
}

export function Navigation({ modules, activeModule, setActiveModule }: NavigationProps) {
  return (
    <aside className="w-80 h-[calc(100vh-73px)] overflow-y-auto bg-white/5 dark:bg-black/20 backdrop-blur-sm border-r border-white/10 sticky top-[73px]">
      <div className="p-4">
        <h2 className="text-sm text-purple-300 mb-4 uppercase tracking-wider">Learning Modules</h2>
        <nav className="space-y-1">
          {modules.map((module, index) => (
            <button
              key={index}
              onClick={() => setActiveModule(index)}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 group ${
                activeModule === index
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                  : 'text-gray-300 hover:bg-white/10'
              }`}
            >
              <span className="text-xl">{module.icon}</span>
              <span className="flex-1 text-sm">{module.title}</span>
              <ChevronRight
                className={`w-4 h-4 transition-transform ${
                  activeModule === index ? 'translate-x-1' : 'group-hover:translate-x-1'
                }`}
              />
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
