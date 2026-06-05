import { AlertTriangle, X } from 'lucide-react';
import type { Topic } from '../data/quizData';
import { TOPIC_ICONS, TOPIC_COLORS } from '../data/quizData';

interface Props {
  topic: Topic;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function TopicConfirmModal({ topic, onConfirm, onCancel }: Props) {
  const colors = TOPIC_COLORS[topic];
  const icon = TOPIC_ICONS[topic];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-sm rounded-2xl overflow-hidden animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* Close button */}
        <button
          onClick={onCancel}
          className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center text-slate-dim hover:text-slate-text hover:bg-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="p-6">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div
              className={`w-16 h-16 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center`}
            >
              <span className="text-3xl">{icon}</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl font-extrabold text-white text-center mb-2">
            Confirm Your League Topic
          </h2>

          {/* Topic Badge */}
          <div className="flex justify-center mb-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${colors.bg} border ${colors.border} ${colors.text} font-bold text-sm`}
            >
              <span>{icon}</span>
              {topic}
            </span>
          </div>

          {/* Warning */}
          <div
            className="rounded-xl p-4 mb-5"
            style={{
              background: 'rgba(251, 191, 36, 0.1)',
              border: '1px solid rgba(251, 191, 36, 0.25)',
            }}
          >
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-300 mb-1">
                  Important: This choice locks for the week
                </p>
                <p className="text-xs text-amber-200/80">
                  You cannot change your selection until next Wednesday!
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-muted text-center mb-6">
            Once confirmed, you'll compete in the <span className={`font-semibold ${colors.text}`}>{topic}</span> league for the entire week. All your quiz scores will count toward this topic's leaderboard.
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 rounded-xl text-sm font-bold text-slate-text border border-slate-400/20 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-3 rounded-xl text-sm font-bold transition-all"
              style={{
                background: 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
                color: '#000D14',
              }}
            >
              Confirm
            </button>
          </div>

          {/* Testing note */}
          <p className="text-[10px] text-slate-dim text-center mt-4">
            Testing mode: You can still switch topics after confirming
          </p>
        </div>
      </div>
    </div>
  );
}
