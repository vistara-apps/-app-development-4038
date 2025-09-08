import React from 'react';
import { BarChart3 } from 'lucide-react';

export function ChartCard({ title }) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <div className="h-48 flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <p className="text-white/60">Chart visualization would appear here</p>
          <p className="text-white/40 text-sm">Integration with chart library needed</p>
        </div>
      </div>
    </div>
  );
}