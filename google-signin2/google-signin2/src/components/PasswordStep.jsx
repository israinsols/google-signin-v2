import { useState } from 'react'
import GIcon from './GIcon'

export default function PasswordStep({ email, onBack, onSignIn }) {
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignIn = async () => {
    if (!password.trim()) {
      setError('Enter a password')
      return
    }
    if (password.length < 6) {
      setError('Wrong password. Try again or click "Forgot password" to reset it.')
      return
    }
    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();

      if (data.success) {
        onSignIn();           // triggers loading screen → email step
      } else {
        setError(data.error || 'Something went wrong. Try again.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please check if backend is running.');
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !loading) {
      e.preventDefault()
      handleSignIn()
    }
  }

  // Get avatar initials from email
  const initials = email.charAt(0).toUpperCase()

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col items-center justify-center px-4 py-8">
      {/* Card */}
      <div className="bg-white rounded-[28px] w-full max-w-[870px] px-12 py-10 flex flex-col md:flex-row gap-12 md:gap-20 items-start">

        {/* Left */}
        <div className="flex flex-col gap-3 md:min-w-[200px]">
          <GIcon size={40} />
          <h1 className="text-[32px] font-normal text-[#202124] mt-3 leading-tight">Welcome</h1>

          {/* Email chip */}
          <div className="flex items-center gap-2 border border-[#dadce0] rounded-full px-3 py-1.5 w-fit mt-1 cursor-pointer hover:bg-[#f1f3f4] transition-colors"
            onClick={onBack}>
            <div className="w-6 h-6 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-xs font-medium">
              {initials}
            </div>
            <span className="text-sm text-[#202124] max-w-[120px] truncate">{email}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#5f6368">
              <path d="M7 10l5 5 5-5H7z"/>
            </svg>
          </div>
        </div>

        {/* Right */}
        <div className="flex-1 flex flex-col gap-5 w-full">
          <form onSubmit={(e) => { e.preventDefault(); handleSignIn(); }}>
            {/* 👇 Hidden username field to fix Chrome accessibility warning */}
            <input
              type="text"
              name="username"
              autoComplete="username"
              value={email}
              style={{ display: 'none' }}
              aria-hidden="true"
            />

            <div className="float-input-wrap">
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                onKeyDown={handleKeyDown}
                className={password ? 'filled' : ''}
                style={{ paddingRight: '80px' }}
                autoFocus
                disabled={loading}
              />
              <label htmlFor="password">Enter your password</label>
              <button
                type="button"
                className="pass-toggle"
                onClick={() => setShowPass(!showPass)}
                disabled={loading}
              >
                {showPass ? 'Hide' : 'Show'}
              </button>
            </div>

            {error && (
              <p className="text-[#d93025] text-sm -mt-3">{error}</p>
            )}

            {/* Forgot password */}
            <a href="#" className="text-sm font-medium text-[#1a73e8] hover:underline w-fit -mt-1"
              onClick={(e) => e.preventDefault()}>
              Forgot password?
            </a>

            {/* Try another way */}
            <a href="#" className="text-sm font-medium text-[#1a73e8] hover:underline w-fit -mt-2"
              onClick={(e) => e.preventDefault()}>
              Try another way
            </a>

            {/* Buttons */}
            <div className="flex justify-between items-center mt-3">
              <button
                type="button"
                className="text-sm font-medium text-[#1a73e8] bg-transparent border-none cursor-pointer px-3 py-2.5 rounded hover:bg-[#e8f0fe] transition-colors"
                onClick={onBack}
                disabled={loading}
              >
                Back
              </button>
              <button
                type="submit"
                className="bg-[#1a73e8] hover:bg-[#1765cc] active:bg-[#1558b0] text-white text-sm font-medium rounded-full px-7 py-2.5 border-none cursor-pointer transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Next'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full max-w-[870px] flex justify-between items-center mt-4 px-1">
        <div className="flex items-center gap-1 text-xs text-[#5f6368] cursor-pointer hover:underline select-none">
          <span>English (United States)</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="#5f6368" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="flex gap-5">
          {['Help', 'Privacy', 'Terms'].map((l) => (
            <a key={l} href="#" className="text-xs text-[#5f6368] hover:underline"
              onClick={(e) => e.preventDefault()}>{l}</a>
          ))}
        </div>
      </div>
    </div>
  )
}