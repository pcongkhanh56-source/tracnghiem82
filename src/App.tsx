import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, Trophy, RotateCcw, BarChart3, LogOut, User, Users } from 'lucide-react';
import confetti from 'canvas-confetti';
import { questions, Question } from './data/questions';
import { MathText } from './components/MathText';
import { playSound } from './lib/audio';
import { cn } from './lib/utils';

type Screen = 'login' | 'quiz' | 'results' | 'stats';

interface UserData {
  name: string;
  className: string;
}

interface AnswerRecord {
  questionId: string;
  isCorrect: boolean;
  userAnswer: any;
}

// Mock database for stats
const mockLeaderboard = [
  { name: 'Nguyễn Văn A', className: '8.1', score: 80, time: '02:15' },
  { name: 'Trần Thị B', className: '8.2', score: 100, time: '03:45' },
  { name: 'Lê Hoàng C', className: '8.5', score: 60, time: '01:30' },
  { name: 'Phạm D', className: '8.10', score: 90, time: '04:10' },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [user, setUser] = useState<UserData>({ name: '', className: '8.1' });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<any>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const classes = Array.from({ length: 10 }, (_, i) => `8.${i + 1}`);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.name.trim()) {
      setScreen('quiz');
      setCurrentQuestionIndex(0);
      setAnswers([]);
    }
  };

  const handleAnswerSubmit = () => {
    if (currentAnswer === null) return;

    const question = questions[currentQuestionIndex];
    let correct = false;

    if (question.type === 'multiple_choice') {
      correct = currentAnswer === question.correctAnswer;
    } else if (question.type === 'short_answer') {
      correct = currentAnswer.toString().trim().toLowerCase() === question.correctAnswer.toString().toLowerCase();
    } else if (question.type === 'true_false') {
      // For true/false, currentAnswer is an object { [statementId]: boolean }
      // It's correct if all statements are answered correctly
      const allAnswered = question.statements.every(s => currentAnswer[s.id] !== undefined);
      if (!allAnswered) return; // Must answer all
      
      correct = question.statements.every(s => currentAnswer[s.id] === s.isTrue);
    }

    setIsCorrect(correct);
    setShowFeedback(true);
    playSound(correct ? 'correct' : 'incorrect');

    setAnswers(prev => [...prev, {
      questionId: question.id,
      isCorrect: correct,
      userAnswer: currentAnswer
    }]);
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    setCurrentAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setScreen('results');
      const finalScore = answers.filter(a => a.isCorrect).length + (isCorrect ? 1 : 0);
      if (finalScore / questions.length >= 0.8) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const renderLogin = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md w-full mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="bg-indigo-600 p-8 text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trophy className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Toán Học Vui Nhộn</h1>
        <p className="text-indigo-100">Đăng nhập để bắt đầu làm bài</p>
      </div>
      <form onSubmit={handleLogin} className="p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Họ và tên</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              required
              value={user.name}
              onChange={e => setUser({ ...user, name: e.target.value })}
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Nhập tên của bạn..."
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Lớp</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Users className="h-5 w-5 text-slate-400" />
            </div>
            <select
              value={user.className}
              onChange={e => setUser({ ...user, className: e.target.value })}
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors appearance-none"
            >
              {classes.map(c => (
                <option key={c} value={c}>Lớp {c}</option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Bắt đầu <ArrowRight className="ml-2 w-4 h-4" />
        </button>
      </form>
    </motion.div>
  );

  const renderQuiz = () => {
    const question = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / questions.length) * 100;

    return (
      <motion.div 
        key={question.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="max-w-3xl w-full mx-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow-sm font-medium text-slate-700 dark:text-slate-300">
              {user.name} - {user.className}
            </div>
          </div>
          <div className="text-slate-500 dark:text-slate-400 font-medium">
            Câu {currentQuestionIndex + 1} / {questions.length}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 mb-8 overflow-hidden">
          <motion.div 
            className="bg-indigo-600 h-2.5 rounded-full" 
            initial={{ width: `${((currentQuestionIndex - 1) / questions.length) * 100}%` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          ></motion.div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-6 md:p-8">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-white leading-relaxed">
              <MathText text={question.text} />
            </h2>
          </div>

          {question.svgIllustration && (
            <div className="mb-8">
              <question.svgIllustration />
            </div>
          )}

          <div className="space-y-4">
            {question.type === 'multiple_choice' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, idx) => (
                  <button
                    key={idx}
                    disabled={showFeedback}
                    onClick={() => setCurrentAnswer(option)}
                    className={cn(
                      "p-4 rounded-xl border-2 text-left transition-all",
                      currentAnswer === option 
                        ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300" 
                        : "border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300",
                      showFeedback && option === question.correctAnswer && "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300",
                      showFeedback && currentAnswer === option && option !== question.correctAnswer && "border-rose-500 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300"
                    )}
                  >
                    <div className="flex items-center">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center mr-3 font-semibold text-sm",
                        currentAnswer === option ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400",
                        showFeedback && option === question.correctAnswer && "bg-emerald-500 text-white",
                        showFeedback && currentAnswer === option && option !== question.correctAnswer && "bg-rose-500 text-white"
                      )}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <MathText text={option} className="text-lg" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {question.type === 'true_false' && (
              <div className="space-y-4">
                {question.statements.map((statement, idx) => (
                  <div key={statement.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                    <div className="mb-4 md:mb-0 md:mr-4 flex-1">
                      <span className="font-medium mr-2">{String.fromCharCode(97 + idx)})</span>
                      <MathText text={statement.text} />
                    </div>
                    <div className="flex space-x-2 shrink-0">
                      <button
                        disabled={showFeedback}
                        onClick={() => setCurrentAnswer({ ...currentAnswer, [statement.id]: true })}
                        className={cn(
                          "px-6 py-2 rounded-lg font-medium transition-colors border",
                          currentAnswer?.[statement.id] === true
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-200 dark:hover:bg-slate-600",
                          showFeedback && statement.isTrue && "bg-emerald-500 text-white border-emerald-500",
                          showFeedback && currentAnswer?.[statement.id] === true && !statement.isTrue && "bg-rose-500 text-white border-rose-500"
                        )}
                      >
                        Đúng
                      </button>
                      <button
                        disabled={showFeedback}
                        onClick={() => setCurrentAnswer({ ...currentAnswer, [statement.id]: false })}
                        className={cn(
                          "px-6 py-2 rounded-lg font-medium transition-colors border",
                          currentAnswer?.[statement.id] === false
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-200 dark:hover:bg-slate-600",
                          showFeedback && !statement.isTrue && "bg-emerald-500 text-white border-emerald-500",
                          showFeedback && currentAnswer?.[statement.id] === false && statement.isTrue && "bg-rose-500 text-white border-rose-500"
                        )}
                      >
                        Sai
                      </button>
                    </div>
                    {showFeedback && (
                      <div className="w-full mt-3 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg">
                        <MathText text={statement.explanation} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {question.type === 'short_answer' && (
              <div className="mt-4">
                <input
                  type="text"
                  disabled={showFeedback}
                  value={currentAnswer || ''}
                  onChange={e => setCurrentAnswer(e.target.value)}
                  placeholder="Nhập câu trả lời của bạn..."
                  className={cn(
                    "w-full p-4 text-lg border-2 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors",
                    showFeedback && isCorrect && "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20",
                    showFeedback && !isCorrect && "border-rose-500 bg-rose-50 dark:bg-rose-900/20"
                  )}
                />
                {showFeedback && !isCorrect && (
                  <div className="mt-3 text-emerald-600 dark:text-emerald-400 font-medium">
                    Đáp án đúng: <MathText text={question.correctAnswer} />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-end">
            {!showFeedback ? (
              <button
                onClick={handleAnswerSubmit}
                disabled={
                  currentAnswer === null || 
                  (question.type === 'true_false' && Object.keys(currentAnswer || {}).length < question.statements.length) ||
                  (question.type === 'short_answer' && currentAnswer.toString().trim() === '')
                }
                className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Kiểm tra <CheckCircle2 className="ml-2 w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="flex items-center px-6 py-3 bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-medium hover:bg-slate-700 dark:hover:bg-white transition-colors"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'} <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            )}
          </div>

          {/* Feedback & Explanation */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 overflow-hidden"
              >
                <div className={cn(
                  "p-6 rounded-xl border",
                  isCorrect 
                    ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800" 
                    : "bg-rose-50 border-rose-200 dark:bg-rose-900/20 dark:border-rose-800"
                )}>
                  <div className="flex items-start">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-500 mr-3 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h3 className={cn(
                        "text-lg font-bold mb-2",
                        isCorrect ? "text-emerald-800 dark:text-emerald-300" : "text-rose-800 dark:text-rose-300"
                      )}>
                        {isCorrect ? 'Chính xác!' : 'Chưa chính xác!'}
                      </h3>
                      <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <MathText text={question.explanation} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  };

  const renderResults = () => {
    const score = answers.filter(a => a.isCorrect).length;
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full mx-auto"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden mb-8">
          <div className="bg-indigo-600 p-10 text-center text-white">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
            <h1 className="text-3xl font-bold mb-2">Hoàn thành bài kiểm tra!</h1>
            <p className="text-indigo-100 text-lg">{user.name} - Lớp {user.className}</p>
          </div>
          
          <div className="p-10 text-center">
            <div className="inline-flex items-center justify-center w-40 h-40 rounded-full border-8 border-indigo-100 dark:border-indigo-900/30 mb-6 relative">
              <div className="absolute inset-0 rounded-full border-8 border-indigo-500" style={{ clipPath: `polygon(0 0, 100% 0, 100% ${percentage}%, 0 ${percentage}%)` }}></div>
              <div className="text-5xl font-bold text-slate-800 dark:text-white">
                {score}<span className="text-2xl text-slate-400">/{questions.length}</span>
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-slate-800 dark:text-white mb-8">
              {percentage >= 80 ? 'Xuất sắc! Bạn làm rất tốt.' : percentage >= 50 ? 'Khá lắm! Cố gắng hơn nữa nhé.' : 'Cần cố gắng nhiều hơn!'}
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setScreen('stats')}
                className="flex items-center px-6 py-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-xl font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
              >
                <BarChart3 className="mr-2 w-5 h-5" /> Bảng xếp hạng
              </button>
              <button
                onClick={() => {
                  setScreen('login');
                  setUser({ name: '', className: '8.1' });
                }}
                className="flex items-center px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <LogOut className="mr-2 w-5 h-5" /> Đăng xuất
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Chi tiết bài làm</h3>
          <div className="space-y-6">
            {questions.map((q, idx) => {
              const answer = answers.find(a => a.questionId === q.id);
              const isCorrect = answer?.isCorrect;
              
              return (
                <div key={q.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 pb-6 last:pb-0">
                  <div className="flex items-start mb-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-4 mt-1",
                      isCorrect ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
                    )}>
                      {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="font-medium text-slate-800 dark:text-white mb-2">
                        Câu {idx + 1}: <MathText text={q.text} />
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Giải thích: </span>
                        <MathText text={q.explanation} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderStats = () => {
    const score = answers.filter(a => a.isCorrect).length;
    const percentage = Math.round((score / questions.length) * 100);
    
    // Add current user to leaderboard for display
    const currentLeaderboard = [...mockLeaderboard, {
      name: `${user.name} (Bạn)`,
      className: user.className,
      score: percentage,
      time: 'Vừa xong'
    }].sort((a, b) => b.score - a.score);

    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full mx-auto"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-indigo-600 p-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white flex items-center">
              <BarChart3 className="mr-3 w-7 h-7" /> Bảng Thống Kê
            </h1>
            <button
              onClick={() => setScreen('results')}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors text-sm font-medium"
            >
              Quay lại
            </button>
          </div>
          
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                  <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Hạng</th>
                  <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Học sinh</th>
                  <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Lớp</th>
                  <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Điểm</th>
                  <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {currentLeaderboard.map((student, idx) => (
                  <tr 
                    key={idx} 
                    className={cn(
                      "border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/30",
                      student.name.includes('(Bạn)') && "bg-indigo-50/50 dark:bg-indigo-900/10"
                    )}
                  >
                    <td className="p-4">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                        idx === 0 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                        idx === 1 ? "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300" :
                        idx === 2 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-500" :
                        "text-slate-500"
                      )}>
                        {idx + 1}
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-800 dark:text-white">
                      {student.name}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{student.className}</td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <div className="w-full max-w-[100px] bg-slate-200 dark:bg-slate-700 rounded-full h-2 mr-3">
                          <div 
                            className={cn(
                              "h-2 rounded-full",
                              student.score >= 80 ? "bg-emerald-500" : student.score >= 50 ? "bg-amber-500" : "bg-rose-500"
                            )}
                            style={{ width: `${student.score}%` }}
                          ></div>
                        </div>
                        <span className="font-medium text-slate-700 dark:text-slate-300">{student.score}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-500 dark:text-slate-400 text-sm">{student.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 md:p-8">
      <AnimatePresence mode="wait">
        {screen === 'login' && renderLogin()}
        {screen === 'quiz' && renderQuiz()}
        {screen === 'results' && renderResults()}
        {screen === 'stats' && renderStats()}
      </AnimatePresence>
    </div>
  );
}
