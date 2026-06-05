import { Crown, ChevronUp, ChevronDown, Minus, Zap, AlertTriangle } from 'lucide-react';
import type { Topic, QuizSession } from '../data/quizData';
import { getRankForXP, getRankByLevel, BOT_WEEKLY_XP, isWeeklyDemotion, WEEK_MS } from '../data/quizData';
import { useUser, AVATARS } from '../context/UserContext';

// Bot players: weeklyXP is their leaderboard score this week.
// lifetimeXP is used only to compute their rank badge.
const BOT_PLAYERS = [
  { name: 'TriviaMaster', weeklyXP: BOT_WEEKLY_XP[0], lifetimeXP: 310_000, change: 0,  avatar: 'T', gradient: 'from-cyan-400 to-blue-500'   },
  { name: 'QuizKing99',   weeklyXP: BOT_WEEKLY_XP[1], lifetimeXP: 265_000, change: 1,  avatar: 'Q', gradient: 'from-emerald-400 to-teal-600' },
  { name: 'BrainStorm',   weeklyXP: BOT_WEEKLY_XP[2], lifetimeXP: 205_000, change: -1, avatar: 'B', gradient: 'from-amber-400 to-orange-600' },
  { name: 'NerdAlert',    weeklyXP: BOT_WEEKLY_XP[3], lifetimeXP: 165_000, change: 2,  avatar: 'N', gradient: 'from-rose-400 to-pink-600'    },
  { name: 'SmartCookie',  weeklyXP: BOT_WEEKLY_XP[4], lifetimeXP: 130_000, change: 0,  avatar: 'S', gradient: 'from-teal-400 to-emerald-600' },
  { name: 'Riddler42',    weeklyXP: BOT_WEEKLY_XP[5], lifetimeXP: 55_000,  change: -2, avatar: 'R', gradient: 'from-slate-400 to-slate-600'  },
  { name: 'KnowItAll',    weeklyXP: BOT_WEEKLY_XP[6], lifetimeXP: 38_000,  change: 0,  avatar: 'K', gradient: 'from-orange-400 to-red-600'   },
] as const;

function rankBadgeStyle(tier: string): { color: string; bg: string; border: string } {
  switch (tier) {
    case 'Champion': return { color: '#FFD700', bg: 'rgba(255,215,0,0.1)',   border: 'rgba(255,215,0,0.25)'   };
    case 'Platinum': return { color: '#06B6D4', bg: 'rgba(6,182,212,0.1)',   border: 'rgba(6,182,212,0.25)'   };
    case 'Gold':     return { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)'  };
    case 'Silver':   return { color: '#94A3B8', bg: 'rgba(148,163,184,0.1)', border: 'rgba(148,163,184,0.25)' };
    default:         return { color: '#B45309', bg: 'rgba(146,64,14,0.1)',   border: 'rgba(146,64,14,0.25)'   };
  }
}

const positionMedal = (pos: number) => {
  if (pos === 1) return '🥇';
  if (pos === 2) return '🥈';
  if (pos === 3) return '🥉';
  return null;
};

interface Props {
  onStartQuiz?: (topic: Topic, resumeSession?: QuizSession) => void;
}

export default function Leaderboard(_props: Props) {
  const { user } = useUser();

  const userEntry = user ? (() => {
    const av = AVATARS.find(a => a.id === user.avatar);
    return {
      name: user.username,
      weeklyXP: user.weeklyXP,
      avatar: av?.emoji ?? user.username[0]?.toUpperCase() ?? '?',
      gradient: av?.gradient ?? 'from-cyan-400 to-blue-600',
      change: 0 as number,
      isMe: true,
    };
  })() : null;

  // Leaderboard sorts by weeklyXP — this week's performance only.
  const allPlayers = (() => {
    type Entry = {
      rank: number; name: string; weeklyXP: number;
      avatar: string; gradient: string; change: number; isMe: boolean;
      lifetimeXP?: number;
    };
    const entries: Entry[] = BOT_PLAYERS.map(p => ({ ...p, isMe: false, rank: 0 }));
    if (userEntry) entries.push({ ...userEntry, rank: 0, lifetimeXP: user?.xp });
    entries.sort((a, b) => b.weeklyXP - a.weeklyXP);
    return entries.map((p, idx) => ({ ...p, rank: idx + 1 }));
  })();

  const top3 = allPlayers.slice(0, 3);
  const totalPlayers = allPlayers.length;
  const demotionCutoff = totalPlayers - Math.floor(totalPlayers * 0.33);

  const msRemaining = user ? Math.max(0, WEEK_MS - (Date.now() - user.weekStartMs)) : 0;
  const daysRemaining = Math.max(1, Math.ceil(msRemaining / (24 * 60 * 60 * 1000)));
  const userWeeklyXP = user?.weeklyXP ?? 0;
  const userInDemotionZone = isWeeklyDemotion(userWeeklyXP);

  const getRankForPlayer = (p: typeof allPlayers[number]) => {
    if (p.isMe && user) return getRankByLevel(user.rankLevel, user.xp);
    return getRankForXP(p.lifetimeXP ?? 0);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Crown className="w-5 h-5 text-amber-400" fill="rgba(251,191,36,0.4)" />
          <h2 className="text-xl font-extrabold text-white">Leaderboard</h2>
        </div>
        <p className="text-xs text-slate-muted">
          Weekly rankings · resets in {daysRemaining} day{daysRemaining !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Weekly Status Banner */}
      {user && (
        <div className="px-4 mb-4">
          <div
            className="rounded-xl px-4 py-3 flex items-center gap-3"
            style={{
              background: userInDemotionZone
                ? 'linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(239,68,68,0.06) 100%)'
                : 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(16,185,129,0.05) 100%)',
              border: userInDemotionZone
                ? '1px solid rgba(239,68,68,0.25)'
                : '1px solid rgba(16,185,129,0.2)',
            }}
          >
            {userInDemotionZone
              ? <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              : <Zap className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            }
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-bold ${userInDemotionZone ? 'text-rose-400' : 'text-emerald-400'}`}>
                {userInDemotionZone ? 'Demotion Zone — Play more quizzes this week' : 'Safe Zone — Keep it up!'}
              </p>
              <p className="text-[10px] text-slate-dim mt-0.5">
                This week: <span className="font-bold text-white">{userWeeklyXP.toLocaleString()} XP</span>
                {' '}· Need &gt;7,000 weekly XP to stay safe
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Podium */}
      <div className="px-4 mb-5">
        <div
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #0D1520 100%)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% -10%, rgba(251,191,36,0.04) 0%, transparent 60%)' }} />
          <div className="flex items-end justify-center gap-3 relative">
            {/* 2nd */}
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${top3[1]?.gradient ?? 'from-slate-400 to-slate-600'} flex items-center justify-center font-bold text-white text-sm`}>
                {top3[1]?.avatar ?? '?'}
              </div>
              <span className="text-xs font-bold text-slate-muted truncate max-w-[64px] text-center">{top3[1]?.name ?? '---'}</span>
              {top3[1] && (() => {
                const r = getRankForPlayer(top3[1]);
                const s = rankBadgeStyle(r.tier);
                return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{r.icon} {r.label}</span>;
              })()}
              <div className="w-14 h-12 rounded-t-lg flex flex-col items-center justify-center" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <span className="text-lg">🥈</span>
                <span className="text-[10px] text-slate-dim font-semibold">{top3[1]?.weeklyXP.toLocaleString() ?? '---'}</span>
              </div>
            </div>
            {/* 1st */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-3 h-3 rounded-full mb-0.5" style={{ background: '#FFD700' }} />
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${top3[0]?.gradient ?? 'from-cyan-400 to-blue-500'} flex items-center justify-center font-bold text-white text-base`} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                {top3[0]?.avatar ?? '?'}
              </div>
              <span className="text-xs font-bold text-white truncate max-w-[72px] text-center">{top3[0]?.name ?? '---'}</span>
              {top3[0] && (() => {
                const r = getRankForPlayer(top3[0]);
                const s = rankBadgeStyle(r.tier);
                return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{r.icon} {r.label}</span>;
              })()}
              <div className="w-16 h-16 rounded-t-lg flex flex-col items-center justify-center" style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.12)', borderBottom: 'none' }}>
                <span className="text-xl">🥇</span>
                <span className="text-[10px] text-cyan-400 font-bold">{top3[0]?.weeklyXP.toLocaleString() ?? '---'}</span>
              </div>
            </div>
            {/* 3rd */}
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${top3[2]?.gradient ?? 'from-amber-400 to-orange-600'} flex items-center justify-center font-bold text-white text-sm`}>
                {top3[2]?.avatar ?? '?'}
              </div>
              <span className="text-xs font-bold text-slate-muted truncate max-w-[64px] text-center">{top3[2]?.name ?? '---'}</span>
              {top3[2] && (() => {
                const r = getRankForPlayer(top3[2]);
                const s = rankBadgeStyle(r.tier);
                return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{r.icon} {r.label}</span>;
              })()}
              <div className="w-14 h-10 rounded-t-lg flex flex-col items-center justify-center" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <span className="text-lg">🥉</span>
                <span className="text-[10px] text-slate-dim font-semibold">{top3[2]?.weeklyXP.toLocaleString() ?? '---'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rankings List */}
      <div className="px-4 mb-6">
        <div className="space-y-2">
          {allPlayers.map((p, listIdx) => {
            const rank = getRankForPlayer(p);
            const badge = rankBadgeStyle(rank.tier);
            const medal = positionMedal(p.rank);
            const isDemotionRow = listIdx >= demotionCutoff;
            const showDemotionDivider = listIdx === demotionCutoff;

            return (
              <div key={p.name}>
                {showDemotionDivider && (
                  <div className="flex items-center gap-2 my-3">
                    <div className="flex-1 h-px" style={{ background: 'rgba(239,68,68,0.25)' }} />
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                      <AlertTriangle className="w-3 h-3 text-rose-400" />
                      <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider">Demotion Zone</span>
                    </div>
                    <div className="flex-1 h-px" style={{ background: 'rgba(239,68,68,0.25)' }} />
                  </div>
                )}
                <div
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-300"
                  style={{
                    background: p.isMe
                      ? 'linear-gradient(135deg, rgba(0,200,232,0.12) 0%, rgba(0,100,200,0.08) 100%)'
                      : isDemotionRow ? 'rgba(239,68,68,0.05)' : 'rgba(26, 34, 53, 0.7)',
                    border: p.isMe
                      ? '1px solid rgba(0, 229, 255, 0.25)'
                      : isDemotionRow ? '1px solid rgba(239,68,68,0.12)' : '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <div className="w-7 text-center flex-shrink-0">
                    {medal
                      ? <span className="text-base">{medal}</span>
                      : <span className={`text-sm font-bold ${p.isMe ? 'text-cyan-400' : isDemotionRow ? 'text-rose-400/60' : 'text-slate-dim'}`}>{p.rank}</span>
                    }
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${p.gradient} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                    {p.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className={`text-sm font-bold truncate ${p.isMe ? 'text-cyan-300' : 'text-slate-text'}`}>{p.name}</p>
                      {p.isMe && <span className="text-[9px] font-bold text-cyan-400 bg-cyan-400/15 px-1.5 py-0.5 rounded-full flex-shrink-0">YOU</span>}
                    </div>
                    <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full mt-0.5" style={{ background: badge.bg, border: `1px solid ${badge.border}` }}>
                      <span className="text-[10px]">{rank.icon}</span>
                      <span className="text-[10px] font-bold" style={{ color: badge.color }}>{rank.label}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="flex items-center gap-1 justify-end">
                      <Zap className="w-3 h-3 text-amber-400" fill="rgba(251,191,36,0.6)" />
                      <span className="text-sm font-bold text-white">{p.weeklyXP.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-0.5 justify-end">
                      {p.change > 0
                        ? <><ChevronUp className="w-3 h-3 text-emerald-400" /><span className="text-[10px] text-emerald-400 font-semibold">{p.change}</span></>
                        : p.change < 0
                        ? <><ChevronDown className="w-3 h-3 text-rose-400" /><span className="text-[10px] text-rose-400 font-semibold">{Math.abs(p.change)}</span></>
                        : <><Minus className="w-3 h-3 text-slate-dim" /><span className="text-[10px] text-slate-dim font-semibold">—</span></>
                      }
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[10px] text-slate-dim text-center mt-4">
          Weekly XP resets every 7 days · Rank is based on lifetime XP
        </p>
      </div>
    </div>
  );
}
