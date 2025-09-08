import React, { useState } from 'react';
import { Upload, Play, Pause, FileAudio, Clock, Check, AlertCircle } from 'lucide-react';
import { SampleUpload } from './SampleUpload';
import { SampleList } from './SampleList';

export function SampleManager({ samples, setSamples }) {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-white mb-4 sm:mb-0">Sample Management</h2>
        <button
          onClick={() => setShowUpload(true)}
          className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors flex items-center space-x-2"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Sample</span>
        </button>
      </div>

      {showUpload && (
        <SampleUpload
          onClose={() => setShowUpload(false)}
          onUpload={(newSample) => {
            setSamples([...samples, { ...newSample, id: Date.now() }]);
            setShowUpload(false);
          }}
        />
      )}

      <SampleList samples={samples} setSamples={setSamples} />
    </div>
  );
}