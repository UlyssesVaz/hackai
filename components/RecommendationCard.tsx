
import React from 'react';
import { BenefitMatch } from '../types';
import { CreditCardIcon, SparklesIcon } from './icons';

interface RecommendationCardProps {
  match: BenefitMatch;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ match }) => {
  return (
    <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl border border-slate-600 shadow-lg w-full max-w-md md:max-w-lg">
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">Top Recommendation</h3>
            <div className="flex items-center space-x-1 text-sm text-green-400 font-bold">
                 <SparklesIcon className="h-4 w-4" />
                <span>Score: {(match.score * 100).toFixed(0)}</span>
            </div>
        </div>
        
        <div className="flex items-center space-x-4 mb-4">
            <div className="bg-slate-600 p-3 rounded-lg">
                <CreditCardIcon className="h-6 w-6 text-white"/>
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{match.title}</h2>
            </div>
        </div>
        
        <div className="space-y-4">
            <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-1">Reason</h4>
                <p className="text-slate-200 text-sm">{match.reason}</p>
            </div>
             <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-1">Action</h4>
                <p className="text-slate-200 text-sm bg-slate-600/50 p-3 rounded-lg">{match.action}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
