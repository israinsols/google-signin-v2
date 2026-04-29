import { useState } from 'react'
import GIcon from './GIcon'

export default function EmailStep({ onNext }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleNext = () => {
    if (!email.trim()) {
      setError('Enter an email or phone number')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/
    if (!emailRegex.test(email) && !phoneRegex.test(email)) {
      setError('Enter a valid email or phone number')
      return
    }
    setError('')
    onNext(email)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleNext()
  }

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col items-center justify-center px-4 py-8">
      {/* Card */}
      <div className="bg-white rounded-[28px] w-full max-w-[870px] px-12 py-10 flex flex-col md:flex-row gap-12 md:gap-20 items-start">

        {/* Left */}
        <div className="flex flex-col gap-3 md:min-w-[200px]">
          <GIcon size={40} />
          <h1 className="text-[32px] font-normal text-[#202124] mt-3 leading-tight">Sign in</h1>
          <p className="text-base text-[#202124]">Use your Google Account</p>
        </div>

        {/* Right */}
        <div className="flex-1 flex flex-col gap-5 w-full">

          {/* Email Input */}
          <div className="float-input-wrap">
            <input
              id="email"
              type="text"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
              onKeyDown={handleKeyDown}
              className={email ? 'filled' : ''}
              autoFocus
            />
            <label htmlFor="email">Email or phone</label>
          </div>

          {error && (
            <p className="text-[#d93025] text-sm -mt-3">{error}</p>
          )}

          {/* Forgot email */}
          <a href="#" className="text-sm font-medium text-[#1a73e8] hover:underline w-fit -mt-1"
            onClick={(e) => e.preventDefault()}>
            Forgot email?
          </a>

          {/* Guest mode text */}
          <p className="text-sm text-[#202124] leading-relaxed mt-1">
            Not your computer? Use Guest mode to sign in privately.{' '}
            <a href="#" className="text-[#1a73e8] hover:underline"
              onClick={(e) => e.preventDefault()}>
              Learn more
            </a>
          </p>

          {/* Buttons */}
          <div className="flex justify-between items-center mt-3">
            <button
              className="text-sm font-medium text-[#1a73e8] bg-transparent border-none cursor-pointer px-3 py-2.5 rounded hover:bg-[#e8f0fe] transition-colors"
              onClick={() => alert('Create account clicked')}
            >
              Create account
            </button>
            <button
              className="bg-[#1a73e8] hover:bg-[#1765cc] active:bg-[#1558b0] text-white text-sm font-medium rounded-full px-7 py-2.5 border-none cursor-pointer transition-colors shadow-sm"
              onClick={handleNext}
            >
              Next
            </button>
          </div>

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
