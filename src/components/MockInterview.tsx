import React, { useState } from 'react';
import { InterviewQuestion, InterviewInputs, MockFeedback } from '../types';
import { getMockFeedback } from '../services/geminiService';
import { Send, Sparkles, RefreshCw, Trophy, Target, ListChecks, MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MockInterviewProps {
  questions: InterviewQuestion[];
  inputs: InterviewInputs;
  onClose: () => void;
}

export const MockInterview: React.FC<MockInterviewProps> = ({ questions, inputs, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<MockFeedback | null>(null);

  const currentQuestion = questions[currentIndex];

  const handleSubmit = async () => {
    if (!answer.trim()) return;
    setIsLoading(true);
    try {
      const result = await getMockFeedback(currentQuestion.question, answer, inputs);
      setFeedback(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const nextQuestion = () => {
    setFeedback(null);
    setAnswer('');
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="bg-indigo-600 p-6 text-white flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-bold">Mock Interview Mode</h2>
            <p className="text-indigo-100 text-xs mt-1">Question {currentIndex + 1} of {questions.length}</p>
          </div>
          <button onClick={onClose} className="text-indigo-100 hover:text-white transition-colors p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600">
              <Target className="w-5 h-5" />
              <h3 className="text-sm font-bold uppercase tracking-wider">The Question</h3>
            </div>
            <p className="text-xl font-semibold text-slate-800 leading-tight">
              {currentQuestion.question}
            </p>
          </div>

          {!feedback ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-600">
                <MessageSquare className="w-4 h-4" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Your Answer</h3>
              </div>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your response here..."
                className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all"
              />
              <button
                disabled={isLoading || !answer.trim()}
                onClick={handleSubmit}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Answer
                  </>
                )}
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Trophy className="w-5 h-5" />
                    <h3 className="text-sm font-bold uppercase tracking-wider">AI Score</h3>
                  </div>
                  <p className="text-4xl font-display font-bold text-indigo-700">{feedback.score}/10</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-indigo-600 font-medium">Performance</p>
                  <p className="text-lg font-bold text-indigo-900">
                    {feedback.score >= 8 ? 'Excellent!' : feedback.score >= 6 ? 'Good Start' : 'Needs Work'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Feedback</h4>
                <p className="text-slate-600 leading-relaxed">{feedback.feedback}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-600">
                  <ListChecks className="w-5 h-5" />
                  <h4 className="text-sm font-bold uppercase tracking-wider">Improvement Tips</h4>
                </div>
                <ul className="space-y-2">
                  {feedback.improvementTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                        {i + 1}
                      </div>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={nextQuestion}
                className="w-full py-4 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Session'}
                <Sparkles className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
