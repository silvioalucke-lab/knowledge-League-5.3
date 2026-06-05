import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, Flag, Zap, Clock, CheckCircle, XCircle, ChevronRight, ChevronsUp, Home, Trophy, Target, TrendingUp, RotateCcw } from 'lucide-react';
import type { QuizQuestion, QuestionResult, QuizSession, Topic } from '../data/quizData';
import { calculateXP, formatXP, formatTime, TOPIC_ICONS, TOPIC_COLORS, saveQuizSession, clearQuizSession, getQuestionsForTopic, loadQuizSession, TIMER_DURATION_MS, getRankByLevel, RANK_LEVELS } from '../data/quizData';
import { useUser } from '../context/UserContext';

type Screen = 'loading' | 'question' | 'intermission' | 'completed';

interface Props {
  topic: Topic;
  resumeSession?: QuizSession;
  onExit: () => void;
}

export default function DailyQuiz({ topic, resumeSession: initialResumeSession, onExit }: Props) {
  const { user, addXP } = useUser();
  const xpCommittedRef = useRef(false);
  const [screen, setScreen] = useState<Screen>('loading');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [timerMs, setTimerMs] = useState(TIMER_DURATION_MS);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showValidation, setShowValidation] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const [totalXP, setTotalXP] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<number>(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // displayIndex tracks which question is currently shown on screen.
  // It only advances when we move to a new question, NOT when a result is recorded.
  const [displayIndex, setDisplayIndex] = useState(0);
  const currentQuestion = questions[displayIndex] || null;
  const totalQuestions = questions.length;

  const topicColors = TOPIC_COLORS[topic];
  const topicIcon = TOPIC_ICONS[topic];

  // Commit XP to user profile exactly once when quiz is completed
  useEffect(() => {
    if (screen === 'completed' && !xpCommittedRef.current && totalXP > 0) {
      xpCommittedRef.current = true;
      addXP(totalXP);
    }
  }, [screen, totalXP, addXP]);

  // Initialize quiz ONCE - either resume or fresh start
  useEffect(() => {
    if (isInitialized) return;

    const savedSession = loadQuizSession();

    if (savedSession && savedSession.selectedTopic === topic) {
      setQuestions(savedSession.questions);
      setResults(savedSession.results);
      setTotalXP(savedSession.totalXP);
      setSessionStartTime(savedSession.startTime);
      setTimerMs(TIMER_DURATION_MS);
      if (savedSession.results.length >= savedSession.questions.length) {
        setScreen('completed');
        clearQuizSession();
      } else {
        setDisplayIndex(savedSession.results.length);
        setScreen('question');
      }
    } else if (initialResumeSession && initialResumeSession.selectedTopic === topic) {
      setQuestions(initialResumeSession.questions);
      setResults(initialResumeSession.results);
      setTotalXP(initialResumeSession.totalXP);
      setSessionStartTime(initialResumeSession.startTime);
      setTimerMs(TIMER_DURATION_MS);
      if (initialResumeSession.results.length >= initialResumeSession.questions.length) {
        setScreen('completed');
        clearQuizSession();
      } else {
        setDisplayIndex(initialResumeSession.results.length);
        setScreen('question');
      }
    } else {
      const topicQuestions = getQuestionsForTopic(topic, 10);
      setQuestions(topicQuestions);
      setResults([]);
      setTotalXP(0);
      setSessionStartTime(Date.now());
      setTimerMs(TIMER_DURATION_MS);
      setDisplayIndex(0);

      const timer = setTimeout(() => {
        setScreen('question');
      }, 800);
      return () => clearTimeout(timer);
    }

    setIsInitialized(true);
  }, [topic, initialResumeSession, isInitialized]);

  // Save session to localStorage whenever results change
  useEffect(() => {
    if (questions.length > 0 && isInitialized && results.length < totalQuestions) {
      const session: QuizSession = {
        selectedTopic: topic,
        questions,
        currentIndex: results.length,
        results,
        totalXP,
        startTime: sessionStartTime,
      };
      saveQuizSession(session);
    }
  }, [results, totalXP, questions, topic, isInitialized, sessionStartTime, totalQuestions]);

  // Timer logic - 12 seconds per question
  useEffect(() => {
    if (screen !== 'question' || showValidation) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setTimerMs((prev) => {
        if (prev <= 100) {
          clearInterval(timerRef.current!);
          handleTimeout();
          return 0;
        }
        return prev - 50;
      });
    }, 50);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [screen, showValidation]);

  const handleTimeout = useCallback(() => {
    if (!currentQuestion) return;

    const result: QuestionResult = {
      questionId: currentQuestion.id,
      selectedIndex: null,
      isCorrect: false,
      timeRemainingMs: 0,
      xpEarned: 0,
    };
    setResults((prev) => [...prev, result]);
    setShowValidation(true);

    setTimeout(() => {
      setShowValidation(false);
      // Check if quiz is done (results.length + 1 >= totalQuestions after this result)
      if (results.length + 1 >= totalQuestions) {
        setScreen('completed');
        clearQuizSession();
      } else {
        setScreen('intermission');
      }
    }, 1000);
  }, [currentQuestion, results.length, totalQuestions]);

  const handleAnswerSelect = useCallback((index: number) => {
    if (showValidation || !currentQuestion) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const selectedChoiceText = currentQuestion.choices[index];
    const isCorrect = selectedChoiceText === currentQuestion.correctAnswer;
    const timeRemaining = timerMs;

    const result: QuestionResult = {
      questionId: currentQuestion.id,
      selectedIndex: index,
      isCorrect,
      timeRemainingMs: timeRemaining,
      xpEarned: calculateXP(isCorrect, timeRemaining),
    };

    setResults((prev) => [...prev, result]);
    setTotalXP((prev) => prev + result.xpEarned);
    setSelectedAnswer(index);
    setShowValidation(true);

    setTimeout(() => {
      setShowValidation(false);
      setSelectedAnswer(null);
      setTimerMs(TIMER_DURATION_MS);
      // Check if quiz is done
      if (results.length + 1 >= totalQuestions) {
        setScreen('completed');
        clearQuizSession();
      } else {
        setScreen('intermission');
      }
    }, 1000);
  }, [showValidation, currentQuestion, timerMs, results.length, totalQuestions]);

  const handleNextQuestion = useCallback(() => {
    setDisplayIndex((prev) => prev + 1);
    setTimerMs(TIMER_DURATION_MS);
    setScreen('question');
  }, []);

  const handleReportQuestion = useCallback(() => {
    setIsReporting(true);
    setTimeout(() => {
      setIsReporting(false);
    }, 1500);
  }, []);

  // When user exits mid-quiz, treat any unanswered current question as timed out (wrong),
  // then save the updated state to localStorage
  const handleExit = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (questions.length > 0 && screen !== 'completed') {
      // If currently on a question screen (not intermission), the current question is unanswered
      // Record it as a timeout so it can never be re-attempted
      let updatedResults = results;
      let updatedXP = totalXP;

      if (screen === 'question' && currentQuestion) {
        const timeoutResult: QuestionResult = {
          questionId: currentQuestion.id,
          selectedIndex: null,
          isCorrect: false,
          timeRemainingMs: 0,
          xpEarned: 0,
        };
        updatedResults = [...results, timeoutResult];
      }

      // If all questions are now answered, clear the session
      if (updatedResults.length >= questions.length) {
        clearQuizSession();
        onExit();
        return;
      }

      const session: QuizSession = {
        selectedTopic: topic,
        questions,
        currentIndex: updatedResults.length,
        results: updatedResults,
        totalXP: updatedXP,
        startTime: sessionStartTime,
      };
      saveQuizSession(session);
    }
    onExit();
  }, [questions, screen, topic, results, totalXP, sessionStartTime, onExit, currentQuestion]);

  const correctCount = results.filter((r) => r.isCorrect).length;
  const avgTimeMs = results.length > 0
    ? results.reduce((sum, r) => sum + (TIMER_DURATION_MS - r.timeRemainingMs), 0) / results.length
    : 0;

  const getCorrectIndex = (q: QuizQuestion): number => {
    return q.choices.findIndex((c) => c === q.correctAnswer);
  };

  // The last answered question's result (used in intermission)
  const lastResult = results.length > 0 ? results[results.length - 1] : null;

  return (
    <div className="min-h-screen pb-safe" style={{ background: '#0D1117' }}>
      {/* Header */}
      <header className="sticky top-0 z-50" style={{ background: 'rgba(13, 17, 23, 0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={handleExit}
            className="flex items-center gap-1 text-sm text-slate-muted hover:text-slate-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit
          </button>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-bold text-white">{formatXP(totalXP)} XP</span>
          </div>
        </div>
        {/* Progress bar */}
        <div className="px-4 pb-3">
          <div className="flex items-center justify-between text-[11px] text-slate-dim mb-1.5">
            <span>Question {Math.min(results.length + 1, totalQuestions)} of {totalQuestions}</span>
            <span>{Math.round((results.length / totalQuestions) * 100)}% complete</span>
          </div>
          <div className="flex items-center gap-0.5">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className="flex-1 h-1.5 rounded-full transition-all duration-300"
                style={{
                  background: idx < results.length
                    ? results[idx]?.isCorrect
                      ? '#10B981'
                      : '#EF4444'
                    : idx === results.length
                    ? 'rgba(0, 229, 255, 0.3)'
                    : 'rgba(255,255,255,0.08)',
                }}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="px-4 py-6">
        {/* Loading Screen */}
        {screen === 'loading' && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: topicColors.bg, border: `1px solid ${topicColors.border}` }}
            >
              <span className="text-3xl">{topicIcon}</span>
            </div>
            <p className="text-sm text-slate-muted">Preparing your {topic} quiz...</p>
          </div>
        )}

        {/* Question Screen */}
        {screen === 'question' && currentQuestion && (
          <div className="animate-fade-in">
            {/* Timer */}
            <div
              className="rounded-xl p-4 mb-5"
              style={{
                background: 'linear-gradient(135deg, #161B26 0%, #12141C 100%)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-dim" />
                  <span className="text-sm font-bold text-slate-text">Time Remaining</span>
                </div>
                <span
                  className="text-xl font-extrabold tabular-nums"
                  style={{
                    color: timerMs <= 3000 ? '#EF4444' : '#E2E8F0',
                    textShadow: 'none',
                  }}
                >
                  {(timerMs / 1000).toFixed(2)}s
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div
                  className="h-full rounded-full transition-all duration-100"
                  style={{
                    width: `${(timerMs / TIMER_DURATION_MS) * 100}%`,
                    background: timerMs <= 3000
                      ? 'linear-gradient(90deg, #EF4444, #F87171)'
                      : timerMs <= 5000
                      ? 'linear-gradient(90deg, #F59E0B, #FBBF24)'
                      : 'linear-gradient(90deg, #06B6D4, #22D3EE)',
                    boxShadow: timerMs <= 3000 ? '0 1px 4px rgba(239,68,68,0.25)' : '0 1px 3px rgba(6,182,212,0.15)',
                  }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div
              className="rounded-2xl p-5 mb-5"
              style={{
                background: 'linear-gradient(135deg, #1E293B 0%, #1A2235 100%)',
                border: '1px solid rgba(255,255,255,0.06)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${topicColors.bg} border ${topicColors.border} ${topicColors.text}`}
                >
                  {topicIcon} {currentQuestion.category}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white leading-relaxed">{currentQuestion.questionText}</h2>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.choices.map((choice, idx) => {
                const isSelected = selectedAnswer === idx;
                const correctIndex = getCorrectIndex(currentQuestion);
                const isCorrectAnswer = idx === correctIndex;
                const showCorrect = showValidation && isCorrectAnswer;
                const showIncorrect = showValidation && isSelected && !isCorrectAnswer;

                let borderColor = 'rgba(255,255,255,0.08)';
                let bgColor = 'rgba(26, 34, 53, 0.7)';
                let textColor = '#E2E8F0';
                let icon = null;

                if (showCorrect) {
                  borderColor = 'rgba(16, 185, 129, 0.5)';
                  bgColor = 'rgba(16, 185, 129, 0.15)';
                  textColor = '#10B981';
                  icon = <CheckCircle className="w-5 h-5" />;
                } else if (showIncorrect) {
                  borderColor = 'rgba(239, 68, 68, 0.5)';
                  bgColor = 'rgba(239, 68, 68, 0.15)';
                  textColor = '#EF4444';
                  icon = <XCircle className="w-5 h-5" />;
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(idx)}
                    disabled={showValidation}
                    className="btn-press w-full rounded-xl p-4 flex items-center justify-between transition-all duration-200"
                    style={{
                      background: bgColor,
                      border: `1px solid ${borderColor}`,
                      opacity: showValidation && !isSelected && !isCorrectAnswer ? 0.5 : 1,
                    }}
                  >
                    <span className="text-sm font-semibold" style={{ color: textColor }}>
                      {choice}
                    </span>
                    {icon}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Intermission Screen */}
        {screen === 'intermission' && lastResult && (
          <div className="animate-fade-in py-12">
            <div className="text-center mb-6">
              <p className="text-xs text-slate-dim uppercase tracking-widest mb-2">Question {displayIndex + 1} of {totalQuestions}</p>
              <div className="flex items-center justify-center gap-2">
                {lastResult.isCorrect ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <span className="text-lg font-bold text-emerald-400">Correct!</span>
                  </>
                ) : lastResult.selectedIndex === null ? (
                  <>
                    <Clock className="w-5 h-5 text-rose-400" />
                    <span className="text-lg font-bold text-rose-400">Time's Up!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span className="text-lg font-bold text-rose-400">Incorrect</span>
                  </>
                )}
              </div>
            </div>

            {/* XP earned for this question */}
            <div
              className="rounded-xl p-4 mb-6 text-center"
              style={{
                background: 'rgba(0, 229, 255, 0.08)',
                border: '1px solid rgba(0, 229, 255, 0.15)',
              }}
            >
              <p className="text-xs text-slate-dim mb-1">XP Earned</p>
              <p className="text-2xl font-extrabold text-cyan-400">
                +{formatXP(lastResult.xpEarned)} XP
              </p>
              {lastResult.isCorrect && (
                <p className="text-[11px] text-slate-muted mt-1">
                  Answered in {formatTime(TIMER_DURATION_MS - lastResult.timeRemainingMs)}
                </p>
              )}
            </div>

            {/* Ready prompt */}
            <div
              className="rounded-2xl p-6 mb-4"
              style={{
                background: 'linear-gradient(135deg, #1A2235 0%, #161B26 100%)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <h3 className="text-lg font-bold text-white text-center mb-2">Ready for the next question?</h3>
              <p className="text-sm text-slate-muted text-center mb-5">Take a breath. Proceed when you're ready.</p>
              <button
                onClick={handleNextQuestion}
                className="btn-press w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
                  color: '#000D14',
                }}
              >
                Next Question
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Report button */}
            <button
              onClick={handleReportQuestion}
              disabled={isReporting}
              className="w-full py-3 rounded-xl text-xs font-semibold text-slate-dim border border-slate-400/10 flex items-center justify-center gap-2 hover:border-slate-400/20 transition-colors"
            >
              {isReporting ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Report submitted</span>
                </>
              ) : (
                <>
                  <Flag className="w-3.5 h-3.5" />
                  Report previous question
                </>
              )}
            </button>
          </div>
        )}

        {/* Completion Screen */}
        {screen === 'completed' && (() => {
          const prevXP = (user?.xp ?? 0) - (xpCommittedRef.current ? 0 : totalXP);
          const newXP = user?.xp ?? 0;
          const rankBefore = getRankByLevel(
            Math.max(0, (user?.rankLevel ?? 0) - (newXP >= (RANK_LEVELS[(user?.rankLevel ?? 0)]?.minXP ?? 0) ? 0 : 0)),
            prevXP
          );
          const rankAfter = getRankByLevel(user?.rankLevel ?? 0, newXP);
          const rankedUp = rankAfter.level > rankBefore.level;
          return (
          <div className="animate-fade-in py-8">
            {/* Rank-up banner */}
            {rankedUp && (
              <div
                className="rounded-2xl p-4 mb-5 flex items-center gap-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(251,191,36,0.2) 0%, rgba(245,158,11,0.12) 100%)',
                  border: '1px solid rgba(251,191,36,0.4)',
                }}
              >
                <ChevronsUp className="w-7 h-7 text-amber-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-extrabold text-amber-300 uppercase tracking-wide">Rank Up!</p>
                  <p className="text-xs text-amber-200/80">{rankBefore.label} → {rankAfter.label}</p>
                </div>
                <span className="ml-auto text-2xl">{rankAfter.icon}</span>
              </div>
            )}

            <div className="text-center mb-6">
              <div
                className="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                }}
              >
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-extrabold text-white mb-1">{topic} Quiz Completed!</h2>
              <p className="text-sm text-slate-muted">Great effort! Here's your summary:</p>
            </div>

            <div
              className="rounded-2xl p-5 mb-4"
              style={{
                background: 'linear-gradient(135deg, #0F2A3F 0%, #091525 100%)',
                border: '1px solid rgba(0, 229, 255, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
              }}
            >
              <div className="text-center mb-5">
                <p className="text-xs text-slate-dim uppercase tracking-widest mb-2">Final Score</p>
                <p className="text-5xl font-extrabold mb-1" style={{ color: correctCount >= 8 ? '#10B981' : correctCount >= 5 ? '#F59E0B' : '#EF4444' }}>
                  {correctCount}/{totalQuestions}
                </p>
                <p className="text-sm text-slate-muted">questions correct</p>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(0, 229, 255, 0.08)' }}>
                  <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                  <p className="text-lg font-extrabold text-white">{formatXP(totalXP)}</p>
                  <p className="text-[10px] text-slate-dim">Total XP</p>
                </div>
                <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(251, 191, 36, 0.08)' }}>
                  <Target className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <p className="text-lg font-extrabold text-white">{Math.round((correctCount / totalQuestions) * 100)}%</p>
                  <p className="text-[10px] text-slate-dim">Accuracy</p>
                </div>
                <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(16, 185, 129, 0.08)' }}>
                  <TrendingUp className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-lg font-extrabold text-white">{formatTime(avgTimeMs)}</p>
                  <p className="text-[10px] text-slate-dim">Avg. Speed</p>
                </div>
              </div>

              {/* Rank Progress */}
              <div
                className="rounded-xl p-4 mb-4"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{rankAfter.icon}</span>
                    <span className="text-sm font-bold text-white">{rankAfter.label}</span>
                  </div>
                  {rankAfter.nextLabel && (
                    <span className="text-xs text-slate-dim">{rankAfter.progressPct}% → {rankAfter.nextLabel}</span>
                  )}
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${rankAfter.progressPct}%`,
                      background: 'linear-gradient(90deg, #00C8E8, #0066FF)',
                      boxShadow: '0 1px 4px rgba(0,200,232,0.3)',
                    }}
                  />
                </div>
                {rankAfter.nextThreshold && (
                  <p className="text-[11px] text-slate-dim mt-1.5 text-right">
                    {(newXP).toLocaleString()} / {rankAfter.nextThreshold.toLocaleString()} XP
                  </p>
                )}
              </div>

              <div className="border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <p className="text-xs text-slate-dim mb-2 font-semibold">XP Breakdown</p>
                <div className="space-y-1.5">
                  {results.map((r, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <span className="text-slate-muted">Q{idx + 1}</span>
                      <span className={r.isCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                        {r.isCorrect ? '+' + formatXP(r.xpEarned) : '0'} XP
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm font-bold mt-3 pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="text-slate-text">Total</span>
                  <span className="text-cyan-400">+{formatXP(totalXP)} XP</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={handleExit}
                className="btn-press w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
                  color: '#000D14',
                }}
              >
                <Home className="w-4 h-4" />
                Return to Dashboard
              </button>
              <button
                onClick={handleExit}
                className="w-full py-3 rounded-xl text-xs font-semibold text-slate-dim border border-slate-400/10 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Review Answers (Coming Soon)
              </button>
            </div>
          </div>
          );
        })()}
      </main>
    </div>
  );
}
