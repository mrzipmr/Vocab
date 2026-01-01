import React from 'react';
import { VocabEntry, VocabType } from '../types';
import { Copy, Trash2, BookOpen, AlertTriangle } from 'lucide-react';

interface WordCardProps {
  entry: VocabEntry;
  onDelete: (id: string) => void;
}

export const WordCard: React.FC<WordCardProps> = ({ entry, onDelete }) => {
  const isPassive = entry.type === VocabType.PASSIVE;

  const copyToClipboard = () => {
    const text = `
${entry.word} – ${entry.type.toLowerCase()} vocabulary ${isPassive ? '⚠️' : '✅'}
Definition: ${entry.definition}

Reason:
${entry.reason}

Phrases:
${entry.phrases.map(p => `${p.text} – ${p.meaning}`).join('\n')}

Note: ${entry.note}
    `.trim();
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className={`px-6 py-4 flex justify-between items-start border-b border-slate-100 ${isPassive ? 'bg-amber-50/50' : 'bg-emerald-50/50'}`}>
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-2xl font-bold text-slate-800 capitalize">{entry.word}</h3>
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
              isPassive 
                ? 'bg-amber-100 text-amber-800 border-amber-200' 
                : 'bg-emerald-100 text-emerald-800 border-emerald-200'
            }`}>
              {isPassive ? <AlertTriangle size={12} /> : <BookOpen size={12} />}
              {entry.type} Vocabulary
            </span>
          </div>
          {entry.definition && (
            <p className="mt-2 text-slate-600 font-medium text-sm border-l-2 border-slate-300 pl-2">
              {entry.definition}
            </p>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <button 
            onClick={copyToClipboard}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Copy formatted text"
          >
            <Copy size={18} />
          </button>
          <button 
            onClick={() => onDelete(entry.id)}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
            title="Delete entry"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Reason */}
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Reason</h4>
          <p className="text-slate-700 leading-relaxed text-sm bg-slate-50 p-3 rounded-lg border border-slate-100">
            {entry.reason}
          </p>
        </div>

        {/* Phrases */}
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Phrases</h4>
          <ul className="space-y-3">
            {entry.phrases.map((phrase, idx) => (
              <li key={idx} className="group">
                <p className="text-slate-800 font-medium border-l-2 border-indigo-200 pl-3 group-hover:border-indigo-500 transition-colors">
                  {phrase.text}
                </p>
                <p className="text-slate-500 text-sm pl-3 mt-1 italic">
                  — {phrase.meaning}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Note */}
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Note</h4>
          <p className="text-slate-600 text-sm italic">
            {entry.note}
          </p>
        </div>
      </div>
    </div>
  );
};