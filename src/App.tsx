import React, { useState } from 'react';
import { InterviewInputs, InterviewQuestion } from './types';
import { generateInterviewQuestions } from './services/geminiService';
import { InputForm } from './components/InputForm';
import { QuestionCard } from './components/QuestionCard';
import { MockInterview } from './components/MockInterview';
import { Sparkles, PlayCircle, Filter, RotateCcw, Download, CheckCircle2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';

export default function App() {
  const [inputs, setInputs] = useState<InterviewInputs | null>(null);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMockMode, setIsMockMode] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [reviewedCount, setReviewedCount] = useState(0);

  const handleGenerate = async (newInputs: InterviewInputs) => {
    setIsLoading(true);
    setError(null);
    setInputs(newInputs);
    try {
      const result = await generateInterviewQuestions(newInputs);
      if (result.length === 0) {
        setError('No questions were generated. Please try again or check your parameters.');
      } else {
        setQuestions(result);
        setReviewedCount(0);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to generate questions. Please ensure your Gemini API key is valid.');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredQuestions = filter === 'All' 
    ? questions 
    : questions.filter(q => q.difficulty === filter);

  const saveToPDF = (q: InterviewQuestion) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('Interview Question Details', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Difficulty: ${q.difficulty}`, 20, 35);
    doc.text(`Type: ${q.type}`, 20, 42);
    
    doc.setFontSize(14);
    doc.text('Question:', 20, 55);
    doc.setFontSize(12);
    const splitQuestion = doc.splitTextToSize(q.question, 170);
    doc.text(splitQuestion, 20, 62);
    
    let y = 62 + (splitQuestion.length * 7);
    
    doc.setFontSize(14);
    doc.text('Purpose:', 20, y + 10);
    doc.setFontSize(12);
    const splitPurpose = doc.splitTextToSize(q.purpose, 170);
    doc.text(splitPurpose, 20, y + 17);
    
    y = y + 17 + (splitPurpose.length * 7);
    
    doc.setFontSize(14);
    doc.text('Sample Answer:', 20, y + 10);
    doc.setFontSize(12);
    const splitAnswer = doc.splitTextToSize(q.sampleAnswer, 170);
    doc.text(splitAnswer, 20, y + 17);
    
    doc.save(`interview-question-${q.id}.pdf`);
  };

  const saveAllToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('Interview Preparation Guide', 20, 20);
    doc.setFontSize(12);
    doc.text(`Role: ${inputs?.jobTitle}`, 20, 30);
    doc.text(`Industry: ${inputs?.industry}`, 20, 37);
    
    let y = 50;
    questions.forEach((q, i) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }
      doc.setFontSize(14);
      doc.text(`${i + 1}. ${q.question}`, 20, y);
      y += 10;
      doc.setFontSize(10);
      const splitAnswer = doc.splitTextToSize(`Answer: ${q.sampleAnswer}`, 170);
      doc.text(splitAnswer, 20, y);
      y += (splitAnswer.length * 5) + 10;
    });
    
    doc.save('full-interview-guide.pdf');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-display font-bold text-slate-800 hidden sm:block">PrepPro AI</h1>
          </div>
          
          {questions.length > 0 && (
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold text-slate-600">
                  {reviewedCount}/{questions.length} Reviewed
                </span>
              </div>
              <button
                onClick={() => setQuestions([])}
                className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                title="Reset"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        <AnimatePresence mode="wait">
          {questions.length === 0 ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 tracking-tight">
                  Master Your Next <span className="text-indigo-600">Interview</span>
                </h2>
                <p className="text-lg text-slate-500">
                  Generate tailored questions, get expert sample answers, and practice with our AI mock interviewer.
                </p>
              </div>
              <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-2xl text-center text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Info className="w-4 h-4" />
                  {error}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* Dashboard Controls */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-display font-bold text-slate-800">
                    {inputs?.jobTitle} Questions
                  </h2>
                  <p className="text-slate-500 text-sm">
                    {inputs?.experienceLevel} Level • {inputs?.industry}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1">
                    {(['All', 'Easy', 'Medium', 'Hard'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setFilter(lvl)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          filter === lvl 
                            ? 'bg-slate-800 text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={() => setIsMockMode(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Mock Interview
                  </button>

                  <button
                    onClick={saveAllToPDF}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Export All
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(reviewedCount / questions.length) * 100}%` }}
                  className="h-full bg-indigo-600"
                />
              </div>

              {/* Questions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredQuestions.map((q, i) => (
                  <QuestionCard 
                    key={q.id} 
                    question={q} 
                    index={i} 
                    onSavePDF={saveToPDF}
                  />
                ))}
              </div>

              {filteredQuestions.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                  <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 font-medium">No questions match the selected difficulty.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mock Interview Modal */}
      <AnimatePresence>
        {isMockMode && inputs && (
          <MockInterview 
            questions={questions} 
            inputs={inputs} 
            onClose={() => setIsMockMode(false)} 
          />
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <footer className="mt-20 py-10 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
          Powered by Gemini AI • Built for Career Success
        </p>
      </footer>
    </div>
  );
}
