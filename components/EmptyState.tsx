import React from 'react';
import { BookDashed } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="bg-slate-100 p-4 rounded-full mb-4">
        <BookDashed size={48} className="text-slate-400" />
      </div>
      <h3 className="text-lg font-semibold text-slate-700 mb-2">Your vocabulary vault is empty</h3>
      <p className="text-slate-500 max-w-sm">
        Start by adding a word above. The AI will help you classify it as Active or Passive and provide context.
      </p>
    </div>
  );
};