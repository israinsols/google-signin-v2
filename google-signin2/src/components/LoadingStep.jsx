export default function LoadingStep() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Google Sans, Roboto, Arial, sans-serif',
      position: 'relative',
    }}>
      {/* Gmail Logo Image */}
      <div style={{ marginBottom: '32px' }}>
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" 
          width={120} 
          height={120} 
          alt="Gmail" 
        />
      </div>

      {/* Progress bar */}
      <div style={{
        width: '300px',
        height: '4px',
        backgroundColor: '#e0e0e0',
        borderRadius: '2px',
        overflow: 'hidden',
        marginBottom: '16px',
      }}>
        <div style={{
          height: '100%',
          backgroundColor: '#EA4335',
          borderRadius: '2px',
          animation: 'gmailProgress 2.4s ease-in-out forwards',
        }} />
      </div>

      {/* Loading text */}
      <p style={{
        color: '#5f6368',
        fontSize: '14px',
        margin: 0,
        letterSpacing: '0.01em',
      }}>
        Loading Gmail
      </p>

      {/* Bottom right links */}
      <div style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        fontSize: '12px',
        color: '#5f6368',
      }}>
        Loading standard view |{' '}
        <a href="#" style={{ color: '#1a73e8', textDecoration: 'none' }}
          onClick={(e) => e.preventDefault()}>
          Load basic HTML
        </a>
        {' '}(for slow connections)
      </div>

      <style>{`
        @keyframes gmailProgress {
          0%   { width: 0%; }
          20%  { width: 25%; }
          50%  { width: 55%; }
          75%  { width: 75%; }
          90%  { width: 88%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}