
import React, { useState } from 'react';
import OnboardingScreen from './components/OnboardingScreen';
import MainScreen from './components/MainScreen';
import { User, Card } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleOnboardingComplete = (name: string, goal: string, cards: Card[]) => {
    setUser({
      user_id: `user_${new Date().getTime()}`,
      name,
      goal,
      cards,
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {user ? (
        <MainScreen user={user} />
      ) : (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}
    </div>
  );
};

export default App;
