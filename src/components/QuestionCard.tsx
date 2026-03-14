import React, { useState } from 'react';
import { InterviewQuestion } from '../types';
import { ChevronDown, ChevronUp, Copy, Check, FileText, Info, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

interface QuestionCardProps {
  question: InterviewQuestion;
  index: number;
  onSavePDF: (q: InterviewQuestion) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, index, onSavePDF }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${question.question}\n\nPurpose: ${question.purpose}\n\nSample Answer: ${question.sampleAnswer}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const difficultyColor = {
    Easy: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Hard: 'bg-rose-100 text-rose-700 border-rose-200',
  }[question.difficulty];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-2xl overflow-hidden transition-all hover:shadow-md"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Question {index + 1}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${difficultyColor}`}>
                {question.difficulty}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-slate-200 text-slate-500 bg-slate-50">
                {question.type}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-slate-800 leading-snug">
              {question.question}
            </h3>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-6 space-y-6 border-t border-slate-100 mt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Info className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Why they ask this</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {question.purpose}
                  </p>
                </div>

                <div className="space-y-2 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Lightbulb className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Sample Strong Answer</h4>
                  </div>
                  <div className="markdown-body text-slate-700">
                    <Markdown>{question.sampleAnswer}</Markdown>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleCopy}
                    className="flex-1 py-2 px-4 rounded-lg bg-white border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy to Clipboard'}
                  </button>
                  <button
                    onClick={() => onSavePDF(question)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all"
                    title="Save as PDF"
                  >
                    <FileText className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
