import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface TopicCardProps {
  topic: any;
  index: number;
}

export function TopicCard({ topic, index }: TopicCardProps) {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  const colors = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-purple-500',
    'from-pink-500 to-rose-500',
  ];

  const gradientColor = colors[index % colors.length];

  return (
    <div className="bg-white/5 dark:bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/20">
      {/* Topic Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradientColor} flex items-center justify-center text-white`}>
            {topic.emoji}
          </div>
          <div className="text-left">
            <h3 className="text-white">{topic.title}</h3>
            <p className="text-sm text-purple-300">{topic.subtitle}</p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-purple-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-purple-400" />
        )}
      </button>

      {/* Topic Content */}
      {isExpanded && (
        <div className="px-6 pb-6 space-y-6">
          {/* Description */}
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-500/20">
            <p className="text-white/90">{topic.description}</p>
          </div>

          {/* Key Points */}
          {topic.keyPoints && topic.keyPoints.length > 0 && (
            <div>
              <h4 className="text-purple-300 mb-3 flex items-center gap-2">
                <span>📌</span> Key Things to Remember:
              </h4>
              <ul className="space-y-2">
                {topic.keyPoints.map((point: string, idx: number) => (
                  <li key={idx} className="text-white/80 flex items-start gap-3">
                    <span className="text-yellow-400 text-xl">★</span>
                    <span className="flex-1">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Code Examples */}
          {topic.examples && topic.examples.length > 0 && (
            <div>
              <h4 className="text-purple-300 mb-3 flex items-center gap-2">
                <span>💻</span> Code Examples:
              </h4>
              <div className="space-y-4">
                {topic.examples.map((example: any, idx: number) => (
                  <div key={idx}>
                    {example.label && (
                      <p className="text-sm text-cyan-400 mb-2">✨ {example.label}</p>
                    )}
                    <CodeBlock code={example.code} />
                    {example.output && (
                      <div className="mt-2 bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                        <p className="text-xs text-green-400 mb-1">Output:</p>
                        <p className="text-white/90 text-sm font-mono">{example.output}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Try It Yourself */}
          {topic.tryIt && (
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-4">
              <h4 className="text-green-400 mb-2 flex items-center gap-2">
                🎮 Try It Yourself!
              </h4>
              <p className="text-white/80 text-sm">{topic.tryIt}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
