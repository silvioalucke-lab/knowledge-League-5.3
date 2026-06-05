import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { getRankLevelForXP, isWeeklyDemotion, WEEK_MS, RANK_LEVELS } from '../data/quizData';

export interface User {
  email: string;
  username: string;
  avatar: string;
  // Lifetime XP — accumulates forever, used only for rank progression.
  xp: number;
  // Weekly XP — resets every 7 days, used for leaderboard position + demotion.
  weeklyXP: number;
  // Stored rank level (0–12). Goes UP when lifetime XP crosses next threshold,
  // DOWN when weekly evaluation places user in bottom 33% of leaderboard.
  rankLevel: number;
  // Timestamp when the current weekly period started.
  weekStartMs: number;
  createdAt: number;
}

const STORAGE_KEY = 'knowledge_league_user';

const AVATARS = [
  { id: 'flame',   emoji: '🔥', gradient: 'from-orange-400 to-red-500'    },
  { id: 'bolt',    emoji: '⚡', gradient: 'from-yellow-400 to-amber-500'  },
  { id: 'diamond', emoji: '💎', gradient: 'from-cyan-400 to-blue-500'     },
  { id: 'star',    emoji: '⭐', gradient: 'from-amber-300 to-yellow-500'  },
  { id: 'crown',   emoji: '👑', gradient: 'from-yellow-400 to-orange-500' },
  { id: 'rocket',  emoji: '🚀', gradient: 'from-sky-400 to-blue-600'      },
  { id: 'brain',   emoji: '🧠', gradient: 'from-pink-400 to-rose-500'     },
  { id: 'shield',  emoji: '🛡️', gradient: 'from-emerald-400 to-teal-500'  },
] as const;

export { AVATARS };

interface UserContextValue {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string) => void;
  signIn: (email: string, password: string) => boolean;
  completeOnboarding: (username: string, avatar: string) => void;
  logout: () => void;
  addXP: (amount: number) => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}

function migrateUser(raw: Partial<User>): User {
  const now = Date.now();
  const xp = raw.xp ?? 0;
  return {
    email: raw.email ?? '',
    username: raw.username ?? '',
    avatar: raw.avatar ?? '',
    xp,
    weeklyXP: raw.weeklyXP ?? 0,
    rankLevel: raw.rankLevel ?? getRankLevelForXP(xp),
    weekStartMs: raw.weekStartMs ?? now,
    createdAt: raw.createdAt ?? now,
  };
}

// On app load: if the weekly window has expired, apply demotion and reset.
// Also ensures rankLevel never lags behind what lifetime XP qualifies for.
function applyWeeklyReset(u: User): User {
  const now = Date.now();
  let { rankLevel, weeklyXP, weekStartMs } = u;

  if (now - weekStartMs >= WEEK_MS) {
    if (isWeeklyDemotion(weeklyXP)) {
      rankLevel = Math.max(0, rankLevel - 1);
    }
    weeklyXP = 0;
    weekStartMs = now;
  }

  // Rank-up: never let stored level fall below what XP has unlocked.
  const xpLevel = getRankLevelForXP(u.xp);
  if (xpLevel > rankLevel) rankLevel = xpLevel;

  return { ...u, rankLevel, weeklyXP, weekStartMs };
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<User>;
        if (parsed.email && parsed.username) {
          const migrated = migrateUser(parsed);
          const evaluated = applyWeeklyReset(migrated);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluated));
          setUser(evaluated);
        }
      }
    } catch {
      // ignore corrupt data
    }
    setLoading(false);
  }, []);

  const persist = useCallback((u: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  }, []);

  const signUp = useCallback((email: string, _password: string) => {
    const now = Date.now();
    const newUser: User = {
      email, username: '', avatar: '',
      xp: 0, weeklyXP: 0, rankLevel: 0, weekStartMs: now, createdAt: now,
    };
    persist(newUser);
    setUser(newUser);
  }, [persist]);

  const signIn = useCallback((email: string, _password: string): boolean => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<User>;
        if (parsed.email === email) {
          const migrated = migrateUser(parsed);
          const evaluated = applyWeeklyReset(migrated);
          persist(evaluated);
          setUser(evaluated);
          return true;
        }
      }
    } catch { /* ignore */ }
    return false;
  }, [persist]);

  const completeOnboarding = useCallback((username: string, avatar: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, username, avatar };
      persist(updated);
      return updated;
    });
  }, [persist]);

  const addXP = useCallback((amount: number) => {
    setUser((prev) => {
      if (!prev) return prev;
      const newXP = prev.xp + amount;
      const newWeeklyXP = prev.weeklyXP + amount;

      // Rank-up: bump level while lifetime XP qualifies for the next tier.
      let rankLevel = prev.rankLevel;
      while (rankLevel < RANK_LEVELS.length - 1 && newXP >= RANK_LEVELS[rankLevel + 1].minXP) {
        rankLevel++;
      }

      const updated: User = { ...prev, xp: newXP, weeklyXP: newWeeklyXP, rankLevel };
      persist(updated);
      return updated;
    });
  }, [persist]);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <UserContext.Provider value={{ user, loading, signUp, signIn, completeOnboarding, logout, addXP }}>
      {children}
    </UserContext.Provider>
  );
}
