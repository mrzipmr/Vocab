import React, { useState, useEffect } from 'react';
import { WordCard } from './components/WordCard';
import { WordForm } from './components/WordForm';
import { EmptyState } from './components/EmptyState';
import { VocabEntry, NewVocabEntry, VocabType } from './types';
import { BookMarked, Search, Filter } from 'lucide-react';

const STORAGE_KEY = 'vocab_vault_data';

const App: React.FC = () => {
  const [entries, setEntries] = useState<VocabEntry[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [filter, setFilter] = useState<'ALL' | VocabType>('ALL');
  const [search, setSearch] = useState('');

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local storage");
      }
    }
  }, []);

  // Save to local storage whenever entries change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const handleSaveEntry = (newEntry: NewVocabEntry) => {
    const entry: VocabEntry = {
      ...newEntry,
      id: crypto.randomUUID(),
      createdAt: Date.now()
    };
    setEntries([entry, ...entries]);
    setIsAdding(false);
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm("Are you sure you want to delete this word?")) {
      setEntries(entries.filter(e => e.id !== id));
    }
  };

  const filteredEntries = entries.filter(entry => {
    const matchesFilter = filter === 'ALL' || entry.type === filter;
    const matchesSearch = entry.word.toLowerCase().includes(search.toLowerCase()) || 
                          entry.reason.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BookMarked className="text-white h-6 w-6" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                VocabVault
              </span>
            </div>
            <button 
                onClick={() => setIsAdding(!isAdding)}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
            >
                {isAdding ? 'Close Form' : 'Add Word'}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Input Form Area */}
        {isAdding && (
            <WordForm 
                onSave={handleSaveEntry} 
                onCancel={() => setIsAdding(false)} 
            />
        )}

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 sticky top-20 bg-slate-50/95 backdrop-blur py-4 z-0">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search your vocabulary..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-2 items-center">
            <Filter size={18} className="text-slate-400" />
            <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
                <option value="ALL">All Words</option>
                <option value={VocabType.ACTIVE}>Active Only</option>
                <option value={VocabType.PASSIVE}>Passive Only</option>
            </select>
          </div>
        </div>

        {/* List */}
        <div className="space-y-6">
          {filteredEntries.length > 0 ? (
            filteredEntries.map(entry => (
              <WordCard 
                key={entry.id} 
                entry={entry} 
                onDelete={handleDeleteEntry}
              />
            ))
          ) : (
            <EmptyState />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;