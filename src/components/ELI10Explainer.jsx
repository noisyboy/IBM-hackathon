import React, { useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { queryStudyBuddy } from '../api';

const SIMPLICITY_MODES = [
  { id: 'child', name: 'Like I’m 10', desc: 'Everyday metaphors and simple examples' },
  { id: 'story', name: 'Story Adventure', desc: 'A memorable narrative explanation' },
  { id: 'highschool', name: 'High School', desc: 'Structured logic and bullet points' },
  { id: 'university', name: 'University Level', desc: 'Definitions and mathematical foundations' },
];

const renderFormattedText = (text) => text.split('\n').map((line, index) => {
  const trimmed = line.trim();
  if (!trimmed) return <div key={index} className="h-2" />;
  const content = trimmed.replace(/^[-*]\s+/, '');
  const parts = content.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) => (
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={partIndex}>{part.slice(2, -2)}</strong>
      : part
  ));
  if (trimmed.startsWith('### ')) return <h4 key={index} className="mb-2 mt-1 text-base font-bold text-slate-900">{trimmed.slice(4)}</h4>;
  if (/^[-*]\s+/.test(trimmed)) return <li key={index} className="ml-5 list-disc">{parts}</li>;
  return <p key={index}>{parts}</p>;
});

const ELI10Explainer = ({ onAddXP }) => {
  const [topicInput, setTopicInput] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('child');
  const [currentResult, setCurrentResult] = useState(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const handleExplain = async () => {
    const question = topicInput.trim();
    if (!question) return;
    setIsExplaining(true);
    try {
      const result = await queryStudyBuddy(question, 'eli10', 10, selectedStyle);
      setCurrentResult({ topic: question, answer: result.answer });
      if (onAddXP) onAddXP(30);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setIsExplaining(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="space-y-2">
          <label htmlFor="concept-question" className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Enter concept or question
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="concept-question"
              type="text"
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
              placeholder="Ask any concept or doubt..."
              value={topicInput}
              onChange={(event) => setTopicInput(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && handleExplain()}
            />
            <button
              onClick={handleExplain}
              disabled={isExplaining || !topicInput.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-xs font-semibold text-white shadow-xs transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
            >
              {isExplaining ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>{isExplaining ? 'Explaining...' : 'Explain It!'}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Explanation Style</label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SIMPLICITY_MODES.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`rounded-xl border p-3 text-left transition-all ${selectedStyle === style.id ? 'border-blue-500 bg-blue-50 text-blue-900 shadow-xs' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'}`}
              >
                <div className="mb-0.5 text-xs font-bold text-slate-900 sm:text-sm">{style.name}</div>
                <div className="text-[11px] leading-tight text-slate-500">{style.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {currentResult && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">Explanation</span>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900">{currentResult.topic}</h2>
          </div>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
            {renderFormattedText(currentResult.answer)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ELI10Explainer;
