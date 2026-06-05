import { useState, useCallback } from 'react';
import BottomNav, { type Tab } from './components/BottomNav';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import Profile from './components/Profile';
import DailyQuiz from './components/DailyQuiz';
import AuthScreen from './components/AuthScreen';
import OnboardingFlow from './components/OnboardingFlow';
import { UserProvider, useUser } from './context/UserContext';
import type { Topic, QuizSession } from './data/quizData';

const tabContent: Record<Tab, React.ComponentType<{ onStartQuiz?: (topic: Topic, resumeSession?: QuizSession) => void }>> = {
  dashboard: Dashboard as React.ComponentType<{ onStartQuiz?: (topic: Topic, resumeSession?: QuizSession) => void }>,
  leaderboard: Leaderboard as React.ComponentType<{ onStartQuiz?: (topic: Topic, resumeSession?: QuizSession) => void }>,
  profile: Profile as React.ComponentType<{ onStartQuiz?: (topic: Topic, resumeSession?: QuizSession) => void }>,
};

function AppContent() {
  const { user, loading } = useUser();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [resumeSession, setResumeSession] = useState<QuizSession | undefined>();
  const [dashboardKey, setDashboardKey] = useState(0);

  const handleStartQuiz = (topic: Topic, session?: QuizSession) => {
    setSelectedTopic(topic);
    setResumeSession(session);
    setShowQuiz(true);
  };

  const handleExitQuiz = useCallback(() => {
    setShowQuiz(false);
    setSelectedTopic(null);
    setResumeSession(undefined);
    setDashboardKey((prev) => prev + 1);
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0D1117' }}>
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
      </div>
    );
  }

  // No user -> Auth screen
  if (!user) {
    return <AuthScreen />;
  }

  // User exists but hasn't completed onboarding
  if (!user.username) {
    return <OnboardingFlow />;
  }

  // Quiz screen takes over the entire view
  if (showQuiz && selectedTopic) {
    return <DailyQuiz topic={selectedTopic} resumeSession={resumeSession} onExit={handleExitQuiz} />;
  }

  const Content = activeTab === 'dashboard' ? Dashboard : tabContent[activeTab];

  return (
    <div className="min-h-screen" style={{ background: '#0D1117' }}>
      <div className="mx-auto max-w-md min-h-screen relative flex flex-col" style={{ background: '#0D1117' }}>
        <div
          className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-px z-40 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.15) 50%, transparent 100%)' }}
        />

        <main className="flex-1 overflow-y-auto pb-20" style={{ scrollbarWidth: 'thin' }}>
          {activeTab === 'dashboard' ? (
            <Dashboard key={dashboardKey} onStartQuiz={handleStartQuiz} />
          ) : (
            <Content onStartQuiz={handleStartQuiz} />
          )}
        </main>

        <BottomNav active={activeTab} onChange={setActiveTab} />
      </div>

      <style>{`
        @media (min-width: 768px) {
          body::before {
            content: '';
            position: fixed;
            inset: 0;
            background: radial-gradient(ellipse at 20% 50%, rgba(0,40,60,0.15) 0%, transparent 50%),
                        radial-gradient(ellipse at 80% 50%, rgba(0,20,40,0.1) 0%, transparent 50%);
            pointer-events: none;
            z-index: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}
