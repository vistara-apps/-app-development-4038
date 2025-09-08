import React from 'react';
import { Play, Clock, Check, AlertCircle, MoreHorizontal } from 'lucide-react';

export function SampleList({ samples, setSamples }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'cleared':
        return <Check className="w-4 h-4 text-green-400" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'cleared':
        return 'bg-green-400/20 text-green-400 border-green-400/30';
      case 'pending':
        return 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30';
      case 'rejected':
        return 'bg-red-400/20 text-red-400 border-red-400/30';
      default:
        return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="text-left p-4 text-white/80 font-medium">Sample</th>
              <th className="text-left p-4 text-white/80 font-medium">Original Track</th>
              <th className="text-left p-4 text-white/80 font-medium">Duration</th>
              <th className="text-left p-4 text-white/80 font-medium">Status</th>
              <th className="text-left p-4 text-white/80 font-medium">Rights Holder</th>
              <th className="text-left p-4 text-white/80 font-medium">Upload Date</th>
              <th className="text-left p-4 text-white/80 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {samples.map((sample) => (
              <tr key={sample.id} className="border-t border-white/10 hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <button className="text-white/70 hover:text-white transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                    <div>
                      <p className="text-white font-medium">{sample.name}</p>
                      <p className="text-white/60 text-sm">{sample.artist}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-white/80">{sample.originalTrack}</td>
                <td className="p-4 text-white/80">{sample.duration}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full border text-xs font-medium ${getStatusColor(sample.status)}`}>
                    {getStatusIcon(sample.status)}
                    <span className="capitalize">{sample.status}</span>
                  </span>
                </td>
                <td className="p-4 text-white/80">{sample.rightsHolder}</td>
                <td className="p-4 text-white/80">{sample.uploadDate}</td>
                <td className="p-4">
                  <button className="text-white/70 hover:text-white transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}