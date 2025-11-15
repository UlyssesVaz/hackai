import React, { useState } from 'react';
import { Card } from '../types';
import { CreditCardIcon, PlusCircleIcon, TrashIcon } from './icons';

interface CardManagerProps {
  cards: Card[];
  setCards: React.Dispatch<React.SetStateAction<Card[]>>;
}

const CardManager: React.FC<CardManagerProps> = ({ cards, setCards }) => {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  const handleAddCard = () => {
    if (!nickname.trim()) {
      setError('Please provide a nickname for the card.');
      return;
    }
    if (cards.some(card => card.nickname.toLowerCase() === nickname.trim().toLowerCase())) {
        setError('A card with this nickname already exists.');
        return;
    }
    const newCard: Card = {
      card_id: `card_${new Date().getTime()}`,
      nickname: nickname.trim(),
    };
    setCards([...cards, newCard]);
    setNickname('');
    setError('');
  };

  const handleDeleteCard = (card_id: string) => {
    setCards(cards.filter(card => card.card_id !== card_id));
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-300">Your Cards</label>
      <div className="space-y-2">
        {cards.map(card => (
          <div key={card.card_id} className="flex items-center justify-between bg-slate-700/50 p-3 rounded-lg">
            <div className="flex items-center space-x-3">
              <CreditCardIcon className="h-5 w-5 text-slate-400" />
              <p className="font-semibold text-white">{card.nickname}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDeleteCard(card.card_id)}
              className="p-1 text-slate-400 hover:text-red-400 transition-colors rounded-full hover:bg-slate-600"
              aria-label={`Delete ${card.nickname}`}
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      
      <div className="flex items-start space-x-2 pt-2">
        <div className='flex-grow'>
            <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Card Nickname (e.g., Amex Gold)"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />
            {error && <p className="text-red-400 text-xs mt-1 ml-1">{error}</p>}
        </div>
        <button
          type="button"
          onClick={handleAddCard}
          className="p-2 text-indigo-400 hover:text-indigo-300 transition-colors"
          aria-label="Add card"
        >
          <PlusCircleIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default CardManager;