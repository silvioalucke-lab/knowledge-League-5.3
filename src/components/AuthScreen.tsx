import { useState } from 'react';
import { Eye, EyeOff, Zap, Shield } from 'lucide-react';
import { useUser } from '../context/UserContext';

type AuthTab = 'signin' | 'signup';

export default function AuthScreen() {
  const { signUp, signIn } = useUser();
  const [tab, setTab] = useState<AuthTab>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);

    // Small delay for UX feel
    setTimeout(() => {
      if (tab === 'signup') {
        signUp(email.trim(), password);
      } else {
        const ok = signIn(email.trim(), password);
        if (!ok) {
          setError('Account not found. Please create one first.');
        }
      }
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0D1117' }}>
      {/* Top accent line */}
      <div
        className="w-full h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.15) 50%, transparent 100%)' }}
      />

      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        {/* Logo / Brand */}
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #00C8E8 0%, #0066FF 100%)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
            }}
          >
            <Zap className="w-8 h-8 text-white" fill="rgba(255,255,255,0.3)" />
          </div>
          <h1 className="text-2xl font-extrabold text-white mb-1">Knowledge League</h1>
          <p className="text-sm text-slate-muted">Test your knowledge. Climb the ranks.</p>
        </div>

        {/* Tab Toggle */}
        <div
          className="flex rounded-xl p-1 mb-6"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <button
            onClick={() => { setTab('signin'); setError(''); }}
            className="flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-200"
            style={{
              background: tab === 'signin' ? 'rgba(0, 200, 232, 0.15)' : 'transparent',
              color: tab === 'signin' ? '#00E5FF' : '#64748B',
              boxShadow: tab === 'signin' ? '0 1px 4px rgba(0, 0, 0, 0.15)' : 'none',
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setTab('signup'); setError(''); }}
            className="flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-200"
            style={{
              background: tab === 'signup' ? 'rgba(0, 200, 232, 0.15)' : 'transparent',
              color: tab === 'signup' ? '#00E5FF' : '#64748B',
              boxShadow: tab === 'signup' ? '0 1px 4px rgba(0, 0, 0, 0.15)' : 'none',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-muted mb-1.5 uppercase tracking-wide">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-dim outline-none transition-all duration-200"
              style={{
                background: 'rgba(26, 34, 53, 0.8)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.4)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-muted mb-1.5 uppercase tracking-wide">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-4 py-3 pr-12 rounded-xl text-sm text-white placeholder-slate-dim outline-none transition-all duration-200"
                style={{
                  background: 'rgba(26, 34, 53, 0.8)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.4)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-dim hover:text-slate-muted transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-xs text-rose-400 font-medium animate-fade-in">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-press w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200"
            style={{
              background: isSubmitting
                ? 'rgba(0, 200, 232, 0.3)'
                : 'linear-gradient(135deg, #00C8E8 0%, #0099CC 100%)',
              boxShadow: isSubmitting ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.25)',
              color: isSubmitting ? 'rgba(255,255,255,0.5)' : '#000D14',
            }}
          >
            {isSubmitting ? 'Please wait...' : tab === 'signup' ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <span className="text-xs text-slate-dim font-medium">or continue with</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {/* Social Buttons (placeholder) */}
        <div className="space-y-3">
          <button
            className="btn-press w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-3 transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#E2E8F0',
            }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          <button
            className="btn-press w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-3 transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#E2E8F0',
            }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            Continue with Apple
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-dim">
            <Shield className="w-3 h-3" />
            <span>Your data is stored locally on this device</span>
          </div>
        </div>
      </div>
    </div>
  );
}
