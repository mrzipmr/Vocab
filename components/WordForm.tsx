import React, { useState } from 'react';
import { analyzeWord } from '../services/geminiService';
import { NewVocabEntry, VocabType } from '../types';
import { Sparkles, Loader2, Save, X, Plus } from 'lucide-react';

interface WordFormProps {
  onSave: (entry: NewVocabEntry) => void;
  onCancel: () => void;
}

export const WordForm: React.FC<WordFormProps> = ({ onSave, onCancel }) => {
  const [wordInput, setWordInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzedData, setAnalyzedData] = useState<NewVocabEntry | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wordInput.trim()) return;

    setLoading(true);
    try {
      const result = await analyzeWord(wordInput);
      setAnalyzedData(result);
    } catch (error) {
      alert("Failed to generate data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleManualSave = () => {
    if (analyzedData) {
      onSave(analyzedData);
    }
  };

  if (!analyzedData) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Plus size={20} className="text-indigo-600"/> Add New Word
        </h3>
        <form onSubmit={handleAnalyze} className="flex gap-3">
          <input
            type="text"
            value={wordInput}
            onChange={(e) => setWordInput(e.target.value)}
            placeholder="Enter a word (e.g., coop, ephemeral, run)..."
            className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            autoFocus
          />
          <button
            type="submit"
            disabled={loading || !wordInput.trim()}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-lg font-medium transition-colors flex items-center gap-2 min-w-[140px] justify-center"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <Sparkles size={18} />
                Analyze
              </>
            )}
          </button>
        </form>
        <p className="text-xs text-slate-400 mt-2 ml-1">
            Powered by Gemini AI to automatically generate definitions, reasons, and examples.
        </p>
      </div>
    );
  }

  // Review & Edit Mode before Saving
  return (
    <div className="bg-white rounded-xl shadow-lg border border-indigo-100 p-6 mb-8 ring-4 ring-indigo-50/50">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800">Review Entry</h3>
        <button onClick={() => setAnalyzedData(null)} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
        </button>
      </div>

      <div className="grid gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Word</label>
                <input 
                    value={analyzedData.word}
                    onChange={e => setAnalyzedData({...analyzedData, word: e.target.value})}
                    className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 outline-none"
                />
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Type</label>
                <select 
                    value={analyzedData.type}
                    onChange={e => setAnalyzedData({...analyzedData, type: e.target.value as VocabType})}
                    className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 outline-none bg-white"
                >
                    <option value={VocabType.ACTIVE}>Active</option>
                    <option value={VocabType.PASSIVE}>Passive</option>
                </select>
            </div>
        </div>
        
        <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Definition</label>
            <input 
                value={analyzedData.definition || ''}
                onChange={e => setAnalyzedData({...analyzedData, definition: e.target.value})}
                className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 outline-none"
                placeholder="Simple English definition"
            />
        </div>

        <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Reason</label>
            <textarea 
                value={analyzedData.reason}
                onChange={e => setAnalyzedData({...analyzedData, reason: e.target.value})}
                className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 outline-none h-20 text-sm"
            />
        </div>

        <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phrases</label>
            {analyzedData.phrases.map((phrase, idx) => (
                <div key={idx} className="flex gap-2 mb-2 last:mb-0">
                    <input 
                        value={phrase.text}
                        onChange={e => {
                            const newPhrases = [...analyzedData.phrases];
                            newPhrases[idx].text = e.target.value;
                            setAnalyzedData({...analyzedData, phrases: newPhrases});
                        }}
                        className="flex-1 p-2 border border-slate-300 rounded text-sm"
                        placeholder="Phrase"
                    />
                    <input 
                        value={phrase.meaning}
                        onChange={e => {
                            const newPhrases = [...analyzedData.phrases];
                            newPhrases[idx].meaning = e.target.value;
                            setAnalyzedData({...analyzedData, phrases: newPhrases});
                        }}
                        className="flex-1 p-2 border border-slate-300 rounded text-sm text-slate-500"
                        placeholder="Meaning"
                    />
                </div>
            ))}
        </div>

        <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Note</label>
            <textarea 
                value={analyzedData.note}
                onChange={e => setAnalyzedData({...analyzedData, note: e.target.value})}
                className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 outline-none h-16 text-sm"
            />
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
            <button 
                onClick={onCancel}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
            >
                Cancel
            </button>
            <button 
                onClick={handleManualSave}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium flex items-center gap-2"
            >
                <Save size={18} />
                Save Entry
            </button>
        </div>
      </div>
    </div>
  );
};