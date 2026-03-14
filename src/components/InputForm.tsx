import React, { useState } from 'react';
import { InterviewInputs, ExperienceLevel, InterviewType, Generation } from '../types';
import { Briefcase, Building2, GraduationCap, Users, MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface InputFormProps {
  onSubmit: (inputs: InterviewInputs) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [inputs, setInputs] = useState<InterviewInputs>({
    jobTitle: '',
    industry: '',
    experienceLevel: 'Entry',
    generation: 'Not Specified',
    interviewType: 'Mixed',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputs);
  };

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit} 
      className="glass-card p-8 rounded-2xl space-y-6 max-w-2xl mx-auto"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-display font-bold text-slate-800">Interview Details</h2>
        <p className="text-slate-500 text-sm">Tell us about the role you're preparing for.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Briefcase className="w-4 h-4" /> Job Title
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Senior Software Engineer"
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            value={inputs.jobTitle}
            onChange={(e) => setInputs({ ...inputs, jobTitle: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Industry
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Technology, Healthcare"
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            value={inputs.industry}
            onChange={(e) => setInputs({ ...inputs, industry: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <GraduationCap className="w-4 h-4" /> Experience Level
          </label>
          <select
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
            value={inputs.experienceLevel}
            onChange={(e) => setInputs({ ...inputs, experienceLevel: e.target.value as ExperienceLevel })}
          >
            <option value="Entry">Entry Level</option>
            <option value="Mid">Mid Level</option>
            <option value="Senior">Senior Level</option>
            <option value="Executive">Executive</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Users className="w-4 h-4" /> Generation (Optional)
          </label>
          <select
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
            value={inputs.generation}
            onChange={(e) => setInputs({ ...inputs, generation: e.target.value as Generation })}
          >
            <option value="Not Specified">Not Specified</option>
            <option value="Gen Z">Gen Z</option>
            <option value="Millennial">Millennial</option>
            <option value="Gen X">Gen X</option>
            <option value="Baby Boomer">Baby Boomer</option>
          </select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> Interview Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {(['Behavioral', 'Technical', 'HR', 'Leadership', 'Mixed'] as InterviewType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setInputs({ ...inputs, interviewType: type })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                  inputs.interviewType === type
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        disabled={isLoading}
        type="submit"
        className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Questions
          </>
        )}
      </button>
    </motion.form>
  );
};
