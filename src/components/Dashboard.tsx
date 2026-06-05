import { useState, useEffect, useCallback } from 'react';
import { Flame, Zap, AlertTriangle, Trophy, Target, RotateCcw, Play } from 'lucide-react';
import type { Topic, QuizSession } from '../data/quizData';
import { TOPIC_ICONS, TOPIC_COLORS, loadQuizSession, clearQuizSession, getRankByLevel, isWeeklyDemotion, TIER_COLORS } from '../data/quizData';
import { useUser, AVATARS } from '../context/UserContext';
import TopicConfirmModal from './TopicConfirmModal';

const categories: { name: Topic; icon: string }[] = [
  { name: 'Chemistry', icon: '🧪' },
  { name: 'Physics', icon: '⚛️' },
  { name: 'History', icon: '📜' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Gaming', icon: '🎮' },
  { name: 'Pop Culture', icon: '🍿' },
  { name: 'Geography', icon: '🌍' },
];

interface Props {
  onStartQuiz: (topic: Topic, resumeSession?: QuizSession) => void;
}

export default function Dashboard({ onStartQuiz }: Props) {
  const { user } = useUser();
  const rank = getRankByLevel(user?.rankLevel ?? 0, user?.xp ?? 0);
  const inDemotionZone = isWeeklyDemotion(user?.weeklyXP ?? 0);
  const tierColors = TIER_COLORS[rank.tier];
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [savedSession, setSavedSession] = useState<QuizSession | null>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  // Load saved session on mount AND whenever the component gains focus
  const refreshSession = useCallback(() => {
    const session = loadQuizSession();
    setSavedSession(session);
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  // Re-read localStorage when the browser tab/window regains focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshSession();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refreshSession]);

  const handleTopicClick = (topic: Topic) => {
    setSelectedTopic(topic);
    // Check if there's a saved session for this topic
    if (savedSession && savedSession.selectedTopic === topic) {
      setShowResumeModal(true);
    } else {
      setShowConfirmModal(true);
    }
  };

  const handleConfirmTopic = () => {
    if (selectedTopic) {
      setShowConfirmModal(false);
      // If there's a saved session for this topic, show resume modal
      if (savedSession && savedSession.selectedTopic === selectedTopic) {
        setShowResumeModal(true);
      } else {
        // Start fresh quiz
        onStartQuiz(selectedTopic);
      }
    }
  };

  const handleCancelModal = () => {
    setShowConfirmModal(false);
    setShowResumeModal(false);
    setSelectedTopic(null);
  };

  const handleResumeQuiz = () => {
    if (savedSession && selectedTopic) {
      onStartQuiz(savedSession.selectedTopic as Topic, savedSession);
      setShowResumeModal(false);
    }
  };

  const handleStartNew = () => {
    if (selectedTopic) {
      clearQuizSession();
      setSavedSession(null);
      onStartQuiz(selectedTopic);
      setShowResumeModal(false);
    }
  };

  const handleDiscardSession = () => {
    clearQuizSession();
    setSavedSession(null);
    setShowResumeModal(false);
    setSelectedTopic(null);
  };

  const getTopicStyles = (topic: Topic) => {
    const colors = TOPIC_COLORS[topic];
    return {
      bg: colors.bg,
      border: colors.border,
      text: colors.text,
    };
  };

  // Calculate progress percentage for saved session
  const getSessionProgress = () => {
    if (!savedSession) return 0;
    return Math.round(((savedSession.currentIndex + 1) / savedSession.questions.length) * 100);
  };

  return (
    <div className="animate-fade-in">
      {/* Header Greeting */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="relative">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${user?.avatar ? (AVATARS.find(a => a.id === user.avatar)?.gradient ?? 'from-cyan-400 to-blue-600') : 'from-cyan-400 to-blue-600'} flex items-center justify-center text-lg font-bold text-white`} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                {user?.avatar ? (AVATARS.find(a => a.id === user.avatar)?.emoji ?? user.username[0]?.toUpperCase() ?? '?') : 'P'}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#0D1117]" />
            </div>
            <div>
              <p className="text-xs text-slate-muted font-medium tracking-wide uppercase">Welcome back</p>
              <h2 className="text-lg font-bold text-slate-text leading-tight">{user?.username || 'Player'}</h2>
            </div>
          </div>

          {/* League Badge */}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${tierColors.badge}`}>
            <span className="text-sm leading-none">{rank.icon}</span>
            <span className="text-xs font-bold text-white tracking-wide">{rank.label}</span>
            {inDemotionZone && <AlertTriangle className="w-3 h-3 text-rose-300" />}
          </div>
        </div>
      </div>

      {/* Active Quiz Session Banner - PROMINENTLY DISPLAYED AT TOP */}
      {savedSession && (
        <div className="px-4 mb-4">
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(0,200,232,0.2) 0%, rgba(0,100,200,0.12) 100%)',
              border: '2px solid rgba(0, 229, 255, 0.35)',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.25)',
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-2 flex items-center justify-between"
              style={{ background: 'rgba(0, 229, 255, 0.1)' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-cyan-500/30 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-cyan-400" fill="currentColor" />
                </div>
                <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide">Active Quiz Session</span>
              </div>
              <button
                onClick={handleDiscardSession}
                className="text-xs text-slate-muted hover:text-slate-text transition-colors"
              >
                Discard
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">{TOPIC_ICONS[savedSession.selectedTopic as Topic]}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-white mb-1">{savedSession.selectedTopic} Quiz</h3>
                  <p className="text-sm text-slate-muted">
                    Question <span className="font-bold text-cyan-400">{savedSession.currentIndex + 1}</span> of <span className="font-bold text-white">{savedSession.questions.length}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-extrabold text-cyan-400">{Math.round(savedSession.totalXP)}</p>
                  <p className="text-xs text-slate-dim">XP earned</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-[11px] text-slate-dim mb-1.5">
                  <span>Progress</span>
                  <span>{getSessionProgress()}%</span>
                </div>
                <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${getSessionProgress()}%`,
                      background: 'linear-gradient(90deg, #00C8E8, #0099CC)',
                      boxShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
                    }}
                  />
                </div>
              </div>

              {/* Resume Button */}
              <button
                onClick={() => {
                  setSelectedTopic(savedSession.selectedTopic as Topic);
                  onStartQuiz(savedSession.selectedTopic as Topic, savedSession);
                }}
                className="btn-press w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
                  color: '#000D14',
                }}
              >
                <RotateCcw className="w-4 h-4" />
                Resume Quiz
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Topic Selection */}
      <div className="px-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-text">Choose Your League</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((cat) => {
            const styles = getTopicStyles(cat.name);
            const isActive = savedSession?.selectedTopic === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => handleTopicClick(cat.name)}
                className={`btn-press rounded-xl p-4 flex flex-col items-center gap-2 border transition-all relative overflow-hidden ${styles.bg} ${styles.border}`}
                style={isActive ? {
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                } : {}}
              >
                {isActive && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                )}
                <span className="text-3xl">{cat.icon}</span>
                <span className={`text-sm font-bold ${styles.text}`}>{cat.name}</span>
                {isActive && (
                  <span className="text-[10px] text-cyan-300 font-semibold">In Progress</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-4 mb-5">
        <div className="grid grid-cols-2 gap-3">
          {/* Daily Streak */}
          <div
            className="rounded-xl p-4 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1A2235 0%, #161B26 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            }}
          >
            <div
              className="absolute -top-4 -right-4 w-16 h-16 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(255, 107, 53, 0.08) 0%, transparent 70%)' }}
            />
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-orange-500/15 border border-orange-500/25">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
              </div>
              <span className="text-xs font-semibold text-slate-dim uppercase tracking-wide">Streak</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-white">5</span>
              <span className="text-sm font-semibold text-orange-400">Days</span>
            </div>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <div
                  key={d}
                  className="flex-1 h-1.5 rounded-full"
                  style={{
                    background: d <= 5
                      ? 'linear-gradient(90deg, #FF6B35, #FF8C5A)'
                      : 'rgba(255,255,255,0.08)',
                  }}
                />
              ))}
            </div>
            <p className="text-xs text-slate-dim mt-1.5">Daily Streak</p>
          </div>

          {/* Total XP */}
          <div
            className="rounded-xl p-4 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1A2235 0%, #161B26 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            }}
          >
            <div
              className="absolute -top-4 -right-4 w-16 h-16 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)' }}
            />
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-cyan-500/15 border border-cyan-500/25">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <span className="text-xs font-semibold text-slate-dim uppercase tracking-wide">Total XP</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white">{(user?.xp ?? 0).toLocaleString()}</span>
            </div>
            <div
              className="mt-2 h-1.5 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${rank.progressPct}%`,
                  background: 'linear-gradient(90deg, #00C8E8, #0066FF)',
                  boxShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
                }}
              />
            </div>
            <p className="text-xs text-slate-dim mt-1.5">
              {rank.nextLabel
                ? `${(user?.xp ?? 0).toLocaleString()} / ${(rank.nextThreshold ?? 0).toLocaleString()} XP → ${rank.nextLabel}`
                : `${(user?.xp ?? 0).toLocaleString()} XP — Max Rank`}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-text">Recent Activity</h3>
        </div>
        <div className="space-y-2">
          {[
            { label: 'Chemistry Quiz', score: '8/10', xp: '+180 XP', time: '2h ago', icon: Target, color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/15' },
            { label: 'History Challenge', score: '6/10', xp: '+120 XP', time: '1d ago', icon: Trophy, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/15' },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl border ${item.border}`}
              style={{ background: 'rgba(26, 34, 53, 0.7)' }}
            >
              <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                <item.icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-text truncate">{item.label}</p>
                <p className="text-xs text-slate-dim">{item.time}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-white">{item.score}</p>
                <p className={`text-xs font-semibold ${item.color}`}>{item.xp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Topic Confirmation Modal */}
      {showConfirmModal && selectedTopic && (
        <TopicConfirmModal
          topic={selectedTopic}
          onConfirm={handleConfirmTopic}
          onCancel={handleCancelModal}
        />
      )}

      {/* Resume Quiz Modal */}
      {showResumeModal && selectedTopic && savedSession && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleCancelModal}
          />
          <div
            className="relative w-full max-w-sm rounded-2xl overflow-hidden animate-fade-in p-6"
            style={{
              background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            }}
          >
            <h2 className="text-xl font-extrabold text-white text-center mb-2">
              Resume or Start New?
            </h2>
            <p className="text-sm text-slate-muted text-center mb-4">
              You have an incomplete quiz in <span className="font-semibold text-cyan-400">{savedSession.selectedTopic}</span>
            </p>
            <div
              className="rounded-xl p-3 mb-5"
              style={{
                background: 'rgba(0, 229, 255, 0.08)',
                border: '1px solid rgba(0, 229, 255, 0.15)',
              }}
            >
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-dim">Progress</span>
                <span className="text-white font-bold">Question {savedSession.currentIndex + 1} of {savedSession.questions.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-dim">XP Earned</span>
                <span className="text-cyan-400 font-bold">{Math.round(savedSession.totalXP)} XP</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleStartNew}
                className="flex-1 py-3 rounded-xl text-sm font-bold text-slate-text border border-slate-400/20 hover:bg-white/5 transition-colors"
              >
                Start New
              </button>
              <button
                onClick={handleResumeQuiz}
                className="flex-1 py-3 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
                  color: '#000D14',
                }}
              >
                Resume Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
