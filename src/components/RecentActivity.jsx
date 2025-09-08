import React from 'react';
import { Clock, Music, Receipt } from 'lucide-react';

export function RecentActivity({ samples, invoices }) {
  const activities = [
    {
      id: 1,
      type: 'sample',
      title: 'New sample uploaded',
      description: 'Beat Sample 01 - Classic Soul Track',
      time: '2 hours ago',
      icon: Music
    },
    {
      id: 2,
      type: 'invoice',
      title: 'Invoice paid',
      description: '$150 payment received',
      time: '4 hours ago',
      icon: Receipt
    },
    {
      id: 3,
      type: 'clearance',
      title: 'Clearance approved',
      description: 'Vocal Chop - R&B Classic',
      time: '1 day ago',
      icon: Clock
    }
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
      <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{activity.title}</p>
                <p className="text-white/70 text-sm">{activity.description}</p>
                <p className="text-white/50 text-xs mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}