
import React, { useState } from 'react';
import { InitiativeTitle } from '../types';

interface Props {
  initiative: InitiativeTitle;
}

const InitiativeCard: React.FC<Props> = ({ initiative }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(initiative.title);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-3">
        <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded uppercase tracking-wider">
          {initiative.grade}
        </span>
        <span className="text-slate-400 text-xs italic">
          {initiative.topic}
        </span>
      </div>
      <h3 className="text-lg font-bold text-slate-800 leading-snug mb-3">
        {initiative.title}
      </h3>
      <p className="text-sm text-slate-600 mb-6 line-clamp-2">
        {initiative.description}
      </p>
      <div className="flex items-center justify-between">
        <button
          onClick={handleCopy}
          className={`flex items-center gap-2 text-sm font-medium transition-colors ${
            copied ? 'text-green-600' : 'text-slate-500 hover:text-blue-600'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              Đã sao chép
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              Sao chép tên
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InitiativeCard;
