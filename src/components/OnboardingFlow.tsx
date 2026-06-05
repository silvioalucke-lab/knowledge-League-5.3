import { useState } from 'react';
import { ChevronRight, User, Check } from 'lucide-react';
import { useUser, AVATARS } from '../context/UserContext';

type Step = 'username' | 'avatar';

export default function OnboardingFlow() {
  const { completeOnboarding } = useUser();
  const [step, setStep] = useState<Step>('username');
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [error, setError] = useState('');

  const handleUsernameNext = () => {
    const trimmed = username.trim();
    if (!trimmed) {
      setError('Please choose a username.');
      return;
    }
    if (trimmed.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (trimmed.length > 20) {
      setError('Username must be 20 characters or less.');
      return;
    }
    setError('');
    setStep('avatar');
  };

  const handleFinish = () => {
    if (!selectedAvatar) {
      // Default to first avatar if none selected
      completeOnboarding(username.trim(), AVATARS[0].id);
    } else {
      completeOnboarding(username.trim(), selectedAvatar);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0D1117' }}>
      {/* Top accent */}
      <div
        className="w-full h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.15) 50%, transparent 100%)' }}
      />

      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div
            className="w-2.5 h-2.5 rounded-full transition-all duration-300"
            style={{
              background: step === 'username' ? '#00E5FF' : 'rgba(0, 229, 255, 0.3)',
              boxShadow: step === 'username' ? '0 1px 4px rgba(0, 0, 0, 0.2)' : 'none',
            }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full transition-all duration-300"
            style={{
              background: step === 'avatar' ? '#00E5FF' : 'rgba(0, 229, 255, 0.3)',
              boxShadow: step === 'avatar' ? '0 1px 4px rgba(0, 0, 0, 0.2)' : 'none',
            }}
          />
        </div>

        {step === 'username' ? (
          <div className="animate-fade-in">
            {/* Icon */}
            <div className="text-center mb-6">
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                style={{
                  background: 'rgba(0, 200, 232, 0.12)',
                  border: '1px solid rgba(0, 229, 255, 0.2)',
                }}
              >
                <User className="w-6 h-6 text-cyan-400" />
              </div>
              <h2 className="text-xl font-extrabold text-white mb-1">Choose Your Username</h2>
              <p className="text-sm text-slate-muted">This is how other players will see you</p>
            </div>

            {/* Input */}
            <div className="mb-4">
              <input
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                onKeyDown={(e) => { if (e.key === 'Enter') handleUsernameNext(); }}
                placeholder="e.g. TriviaKing99"
                maxLength={20}
                autoFocus
                className="w-full px-4 py-3.5 rounded-xl text-sm text-white placeholder-slate-dim outline-none transition-all duration-200 text-center font-semibold"
                style={{
                  background: 'rgba(26, 34, 53, 0.8)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.4)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
              />
            </div>

            {/* Character count */}
            <p className="text-xs text-slate-dim text-center mb-2">{username.length}/20 characters</p>

            {/* Error */}
            {error && (
              <p className="text-xs text-rose-400 font-medium text-center mb-3 animate-fade-in">{error}</p>
            )}

            {/* Next button */}
            <button
              onClick={handleUsernameNext}
              className="btn-press w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
                color: '#000D14',
              }}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="animate-fade-in">
            {/* Icon */}
            <div className="text-center mb-6">
              <h2 className="text-xl font-extrabold text-white mb-1">Pick Your Avatar</h2>
              <p className="text-sm text-slate-muted">Choose an icon that represents you</p>
            </div>

            {/* Avatar Grid */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {AVATARS.map((av) => {
                const isSelected = selectedAvatar === av.id;
                return (
                  <button
                    key={av.id}
                    onClick={() => setSelectedAvatar(av.id)}
                    className="btn-press relative rounded-xl p-3 flex flex-col items-center gap-2 transition-all duration-200"
                    style={{
                      background: isSelected
                        ? 'rgba(0, 200, 232, 0.15)'
                        : 'rgba(26, 34, 53, 0.6)',
                      border: isSelected
                        ? '2px solid rgba(0, 229, 255, 0.5)'
                        : '1px solid rgba(255,255,255,0.06)',
                      boxShadow: isSelected
                        ? '0 2px 8px rgba(0, 0, 0, 0.2)'
                        : 'none',
                    }}
                  >
                    {isSelected && (
                      <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center">
                        <Check className="w-3 h-3 text-[#000D14]" />
                      </div>
                    )}
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${av.gradient} flex items-center justify-center text-lg`}
                    >
                      {av.emoji}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Preview */}
            {selectedAvatar && (
              <div
                className="rounded-xl p-4 mb-6 flex items-center gap-3 animate-fade-in"
                style={{
                  background: 'rgba(0, 229, 255, 0.06)',
                  border: '1px solid rgba(0, 229, 255, 0.12)',
                }}
              >
                {(() => {
                  const av = AVATARS.find((a) => a.id === selectedAvatar);
                  if (!av) return null;
                  return (
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${av.gradient} flex items-center justify-center text-lg`}>
                      {av.emoji}
                    </div>
                  );
                })()}
                <div>
                  <p className="text-sm font-bold text-white">{username.trim()}</p>
                  <p className="text-xs text-slate-muted">This is how you'll appear</p>
                </div>
              </div>
            )}

            {/* Finish button */}
            <button
              onClick={handleFinish}
              className="btn-press w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200"
              style={{
                background: selectedAvatar
                  ? 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)'
                  : 'rgba(0, 200, 232, 0.3)',
                boxShadow: selectedAvatar ? '0 0 20px rgba(0, 229, 255, 0.25)' : 'none',
                color: selectedAvatar ? '#000D14' : 'rgba(255,255,255,0.4)',
              }}
            >
              <Check className="w-4 h-4" />
              Finish Setup
            </button>

            {/* Skip link */}
            <button
              onClick={handleFinish}
              className="w-full py-2.5 mt-2 text-xs text-slate-dim hover:text-slate-muted transition-colors"
            >
              Skip for now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
