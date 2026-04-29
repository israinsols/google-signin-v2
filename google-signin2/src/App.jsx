import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import EmailStep from './components/EmailStep';
import PasswordStep from './components/PasswordStep';
import SuccessStep from './components/SuccessStep';
import Dashboard from './components/Dashboard';
import LoadingStep from './components/LoadingStep';

function App() {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleEmailNext = (enteredEmail) => {
    setEmail(enteredEmail);
    setStep('password');
  };

  const handleSignIn = () => {
    // Show loading screen, then redirect back to sign-in (email step)
    setStep('loading');
    setTimeout(() => {
      setEmail('');
      setStep('email');
    }, 2500);
  };

  const handleBack = () => {
    setStep('email');
  };

  const handleSignOut = () => {
    setEmail('');
    setStep('email');
    navigate('/');
  };

  // Render based on step (for normal flow)
  const renderStep = () => {
    if (step === 'password') {
      return (
        <PasswordStep
          email={email}
          onBack={handleBack}
          onSignIn={handleSignIn}
        />
      );
    }
    if (step === 'loading') {
      return <LoadingStep />;
    }
    if (step === 'success') {
      return (
        <SuccessStep
          email={email}
          onSignOut={handleSignOut}
        />
      );
    }
    return <EmailStep onNext={handleEmailNext} />;
  };

  return (
    <Routes>
      <Route path="/" element={renderStep()} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;