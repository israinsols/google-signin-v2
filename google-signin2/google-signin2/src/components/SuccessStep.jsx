import GIcon from './GIcon'

export default function SuccessStep({ email, onSignOut }) {
  const initials = email.charAt(0).toUpperCase()

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col items-center justify-center px-4 py-8">
      <div className="bg-white rounded-[28px] w-full max-w-[500px] px-12 py-12 flex flex-col items-center text-center gap-6">

        <GIcon size={40} />

        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-3xl font-medium mt-2">
          {initials}
        </div>

        <div>
          <h2 className="text-2xl font-normal text-[#202124]">Welcome!</h2>
          <p className="text-sm text-[#5f6368] mt-1">{email}</p>
        </div>

        {/* Checkmark */}
        <div className="w-14 h-14 rounded-full bg-[#e6f4ea] flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M5 12l5 5L20 7" stroke="#34a853" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <p className="text-base text-[#202124]">You are signed in successfully!</p>

        <button
          className="mt-2 bg-[#1a73e8] hover:bg-[#1765cc] text-white text-sm font-medium rounded-full px-8 py-2.5 border-none cursor-pointer transition-colors"
          onClick={onSignOut}
        >
          Sign out
        </button>
      </div>
    </div>
  )
}
