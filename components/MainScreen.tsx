import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage, ChatRole, BenefitMatch } from '../types';
import { getCardRecommendation } from '../services/geminiService';
import { BotIcon, SendIcon, SparklesIcon, TargetIcon, UserIcon } from './icons';
import ChatBubble from './ChatBubble';

interface MainScreenProps {
  user: User;
}

const MainScreen: React.FC<MainScreenProps> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'initial',
      role: ChatRole.MODEL,
      text: `Hi ${user.name}! I'm ready to help you maximize your rewards. Where are you shopping today? (e.g., "I'm at Chipotle")`,
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: ChatRole.USER,
      text: input,
    };

    const loadingMessage: ChatMessage = {
      id: `loading_${Date.now()}`,
      role: ChatRole.MODEL,
      isLoading: true,
    };

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setInput('');

    try {
      const recommendation = await getCardRecommendation(user, input);
      const modelMessage: ChatMessage = {
        id: `model_${Date.now()}`,
        role: ChatRole.MODEL,
        recommendation,
      };
      setMessages(prev => [...prev.filter(m => !m.isLoading), modelMessage]);
    } catch (error) {
      console.error('Error fetching recommendation:', error);
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        role: ChatRole.SYSTEM,
        text: 'Sorry, I had trouble finding a recommendation. Please try again.',
      };
      setMessages(prev => [...prev.filter(m => !m.isLoading), errorMessage]);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-slate-900">
        <header className="bg-slate-800/50 border-b border-slate-700 p-4 shadow-md backdrop-blur-sm z-10">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <SparklesIcon className="h-8 w-8 text-indigo-400"/>
                    <div>
                        <h1 className="text-xl font-bold text-white">FinBeam</h1>
                        <p className="text-sm text-slate-400">Welcome, {user.name}!</p>
                    </div>
                </div>
                <div className="text-right hidden sm:block">
                     <p className="text-sm font-semibold text-slate-300 flex items-center gap-2"><TargetIcon className="h-4 w-4 text-indigo-400"/> Your Goal</p>
                     <p className="text-xs text-slate-400">{user.goal}</p>
                </div>
            </div>
        </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map(msg => (
            <ChatBubble key={msg.id} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-slate-800/50 border-t border-slate-700 p-4 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center bg-slate-700 rounded-full p-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              placeholder="Type your location or purchase..."
              className="flex-1 bg-transparent px-4 py-2 text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="bg-indigo-600 rounded-full p-3 text-white hover:bg-indigo-700 transition-colors disabled:bg-slate-500"
              disabled={!input.trim()}
            >
              <SendIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainScreen;