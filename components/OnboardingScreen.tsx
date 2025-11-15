import React, { useState } from 'react';
import { Card } from '../types';
import CardManager from './CardManager';
import { BotIcon, UserIcon, TargetIcon } from './icons';

interface OnboardingScreenProps {
  onComplete: (name: string, goal: string, cards: Card[]) => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [cards, setCards] = useState<Card[]>([]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !goal || cards.length === 0) {
      setError('Please fill out all fields and add at least one card.');
      return;
    }
    setError('');
    onComplete(name, goal, cards);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="w-full max-w-md bg-slate-800/50 rounded-2xl shadow-2xl p-8 border border-slate-700 backdrop-blur-sm">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-indigo-500 rounded-full p-3 mb-4">
                <BotIcon className="h-8 w-8 text-white"/>
            </div>
          <h1 className="text-3xl font-bold text-white">Welcome to FinBeam</h1>
          <p className="text-slate-400 mt-2">Let's get you set up to save money.</p>
        </div>
        
        {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-lg mb-4 text-sm">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
              What's your name?
            </label>
            <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ulysses Vazquez"
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    required
                />
            </div>
          </div>

          <div>
            <label htmlFor="goal" className="block text-sm font-medium text-slate-300 mb-2">
              What's your primary savings goal?
            </label>
             <div className="relative">
                <TargetIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                    id="goal"
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g., Vacation fund $3000 in 6 months"
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    required
                />
            </div>
          </div>

          <CardManager cards={cards} setCards={setCards} />
          
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            Start Maximizing Rewards
          </button>
        </form>
      </div>
    </div>
  );
};

export default OnboardingScreen;