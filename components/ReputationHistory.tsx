'use client';

import { ClockIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

const mockEvents = [
  {
    id: 1,
    type: 'recommended_accepted',
    description: 'Your recommendation was accepted',
    tokens: '+15.5',
    timestamp: '2 hours ago',
    status: 'success',
  },
  {
    id: 2,
    type: 'profile_updated',
    description: 'Profile preferences updated',
    tokens: '+5.0',
    timestamp: '1 day ago',
    status: 'success',
  },
  {
    id: 3,
    type: 'recommendation_pending',
    description: 'Recommendation submitted for review',
    tokens: 'Pending',
    timestamp: '2 days ago',
    status: 'pending',
  },
];

export function ReputationHistory() {
  return (
    <div className="bg-surface p-6 rounded-lg border border-gray-800 shadow-card">
      <h3 className="text-xl font-semibold mb-4">Reputation History</h3>
      
      <div className="space-y-4">
        {mockEvents.map(event => (
          <div
            key={event.id}
            className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              event.status === 'success' ? 'bg-success/20' :
              event.status === 'pending' ? 'bg-accent/20' : 'bg-error/20'
            }`}>
              {event.status === 'success' ? (
                <CheckCircleIcon className="h-6 w-6 text-success" />
              ) : event.status === 'pending' ? (
                <ClockIcon className="h-6 w-6 text-accent" />
              ) : (
                <XCircleIcon className="h-6 w-6 text-error" />
              )}
            </div>
            
            <div className="flex-1">
              <p className="font-medium">{event.description}</p>
              <p className="text-sm text-gray-400">{event.timestamp}</p>
            </div>
            
            <div className={`font-semibold ${
              event.status === 'success' ? 'text-success' :
              event.status === 'pending' ? 'text-accent' : 'text-error'
            }`}>
              {event.tokens}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
