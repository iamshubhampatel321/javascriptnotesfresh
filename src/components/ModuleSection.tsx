import { TopicCard } from './TopicCard';
import { Lightbulb } from 'lucide-react';

interface ModuleSectionProps {
  module: any;
}

export function ModuleSection({ module }: ModuleSectionProps) {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Module Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-6xl">{module.icon}</div>
          <div>
            <h2 className="text-white text-3xl mb-2">{module.title}</h2>
            <p className="text-purple-300">{module.description}</p>
          </div>
        </div>

        {/* Fun Fact */}
        {module.funFact && (
          <div className="mt-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-4 flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-yellow-400 mb-1">Did You Know? 🤔</h3>
              <p className="text-white/90 text-sm">{module.funFact}</p>
            </div>
          </div>
        )}
      </div>

      {/* Topics */}
      <div className="space-y-6">
        {module.topics.map((topic: any, index: number) => (
          <TopicCard key={index} topic={topic} index={index} />
        ))}
      </div>
    </div>
  );
}
