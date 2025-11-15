
import React from 'react';
import { ChatMessage, ChatRole } from '../types';
import RecommendationCard from './RecommendationCard';
import { BotIcon, UserIcon } from './icons';

interface ChatBubbleProps {
  message: ChatMessage;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isUser = message.role === ChatRole.USER;

  if (message.isLoading) {
    return (
        <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 bg-slate-700 rounded-full p-2">
                <BotIcon className="h-6 w-6 text-indigo-400" />
            </div>
            <div className="flex items-center space-x-2 pt-2">
                <div className="h-2.5 w-2.5 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                <div className="h-2.5 w-2.5 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.1s]"></div>
                <div className="h-2.5 w-2.5 bg-indigo-400 rounded-full animate-pulse"></div>
            </div>
      </div>
    );
  }

  if (message.recommendation) {
    return (
        <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 bg-slate-700 rounded-full p-2">
                <BotIcon className="h-6 w-6 text-indigo-400" />
            </div>
             <RecommendationCard match={message.recommendation} />
        </div>
    );
  }
  
  if (message.role === ChatRole.SYSTEM) {
    return (
        <div className="text-center text-xs text-slate-500 py-2">
            {message.text}
        </div>
    );
  }

  return (
    <div className={`flex items-start space-x-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 bg-slate-700 rounded-full p-2">
          <BotIcon className="h-6 w-6 text-indigo-400" />
        </div>
      )}
      <div
        className={`max-w-md md:max-w-lg rounded-2xl px-5 py-3 ${
          isUser
            ? 'bg-indigo-600 text-white rounded-br-lg'
            : 'bg-slate-700 text-slate-200 rounded-bl-lg'
        }`}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
      {isUser && (
        <div className="flex-shrink-0 bg-slate-700 rounded-full p-2">
          <UserIcon className="h-6 w-6 text-slate-300" />
        </div>
      )}
    </div>
  );
};

export default ChatBubble;
