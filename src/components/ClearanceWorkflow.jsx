import React, { useState } from 'react';
import { Send, FileText, CheckCircle, Clock } from 'lucide-react';
import { ClearanceForm } from './ClearanceForm';

export function ClearanceWorkflow({ samples, setSamples }) {
  const [selectedSample, setSelectedSample] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const pendingSamples = samples.filter(sample => sample.status === 'pending');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-white mb-4 sm:mb-0">Clearance Workflow</h2>
        <div className="flex space-x-3">
          <select className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-accent">
            <option value="all">All Samples</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
          </select>
        </div>
      </div>

      {showForm && selectedSample && (
        <ClearanceForm
          sample={selectedSample}
          onClose={() => {
            setShowForm(false);
            setSelectedSample(null);
          }}
          onSubmit={(clearanceData) => {
            // Update sample status
            setSamples(samples.map(s => 
              s.id === selectedSample.id 
                ? { ...s, status: 'in-progress', clearanceData }
                : s
            ));
            setShowForm(false);
            setSelectedSample(null);
          }}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Samples Awaiting Clearance</h3>
            <div className="space-y-4">
              {pendingSamples.map((sample) => (
                <div
                  key={sample.id}
                  className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">{sample.name}</h4>
                      <p className="text-white/70 text-sm">{sample.originalTrack} - {sample.artist}</p>
                      <p className="text-white/60 text-xs mt-1">Rights Holder: {sample.rightsHolder}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedSample(sample);
                          setShowForm(true);
                        }}
                        className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors flex items-center space-x-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Start Clearance</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {pendingSamples.length === 0 && (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                  <p className="text-white/70">No samples pending clearance</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Clearance Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-white/70">Pending</span>
                <span className="text-yellow-400 font-medium">{samples.filter(s => s.status === 'pending').length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">In Progress</span>
                <span className="text-blue-400 font-medium">{samples.filter(s => s.status === 'in-progress').length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Cleared</span>
                <span className="text-green-400 font-medium">{samples.filter(s => s.status === 'cleared').length}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>View Templates</span>
              </button>
              <button className="w-full bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Schedule Follow-up</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}