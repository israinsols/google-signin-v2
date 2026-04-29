import GIcon from './GIcon'

export default function LoadingStep() {
  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col items-center justify-center px-4 py-8">
      {/* Card */}
      <div className="bg-white rounded-[28px] w-full max-w-[870px] px-12 py-14 flex flex-col items-center justify-center gap-8 min-h-[260px]">

        <GIcon size={40} />

        {/* Google-style progress bar */}
        <div className="w-full max-w-[320px] flex flex-col items-center gap-6">
          {/* Thin animated progress line */}
          <div className="w-full h-[3px] bg-[#e8eaed] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1a73e8] rounded-full"
              style={{
                animation: 'googleProgress 2.2s ease-in-out forwards',
              }}
            />
          </div>
          <p className="text-sm text-[#5f6368]">Signing in...</p>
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

      <style>{`
        @keyframes googleProgress {
          0%   { width: 0%; }
          30%  { width: 40%; }
          60%  { width: 70%; }
          85%  { width: 88%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}
