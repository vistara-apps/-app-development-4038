import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function StatsCard({ title, value, change, trend, icon: Icon }) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 card-hover">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/70 text-sm">{title}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className="bg-white/20 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="flex items-center mt-4">
        {trend === 'up' ? (
          <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
        )}
        <span className={`text-sm ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </span>
        <span className="text-white/70 text-sm ml-1">vs last period</span>
      </div>
    </div>
  );
}