import React, { useState } from 'react';
import { X, Send, Calculator, FileText } from 'lucide-react';

export function ClearanceForm({ sample, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    usage: 'commercial',
    territory: 'worldwide',
    duration: '10',
    royaltyRate: '15',
    advanceAmount: '500',
    message: `Dear Rights Holder,

I am writing to request clearance for the use of "${sample.originalTrack}" in my upcoming music project.

Sample Details:
- Duration: ${sample.duration}
- Usage: Commercial release
- Territory: Worldwide

I would like to discuss licensing terms and compensation. Please let me know your requirements.

Best regards,`
  });

  const calculateEstimatedFee = () => {
    const baseFee = parseInt(formData.advanceAmount) || 0;
    const royalty = parseInt(formData.royaltyRate) || 0;
    return baseFee + (royalty * 10); // Simplified calculation
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">Request Clearance</h3>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6 bg-white/5 rounded-lg p-4">
          <h4 className="text-white font-medium mb-2">Sample: {sample.name}</h4>
          <p className="text-white/70 text-sm">Original: {sample.originalTrack} - {sample.artist}</p>
          <p className="text-white/70 text-sm">Rights Holder: {sample.rightsHolder}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-white mb-2">Usage Type</label>
                <select
                  value={formData.usage}
                  onChange={(e) => setFormData({ ...formData, usage: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="commercial">Commercial Release</option>
                  <option value="promotional">Promotional Use</option>
                  <option value="educational">Educational Use</option>
                </select>
              </div>

              <div>
                <label className="block text-white mb-2">Territory</label>
                <select
                  value={formData.territory}
                  onChange={(e) => setFormData({ ...formData, territory: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="worldwide">Worldwide</option>
                  <option value="us">United States</option>
                  <option value="europe">Europe</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-white mb-2">Duration (seconds)</label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-white mb-2">Royalty Rate (%)</label>
                <input
                  type="number"
                  value={formData.royaltyRate}
                  onChange={(e) => setFormData({ ...formData, royaltyRate: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-white mb-2">Advance Amount ($)</label>
                <input
                  type="number"
                  value={formData.advanceAmount}
                  onChange={(e) => setFormData({ ...formData, advanceAmount: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="bg-accent/20 border border-accent/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Calculator className="w-4 h-4 text-accent" />
                  <span className="text-accent font-medium">Estimated Total Fee</span>
                </div>
                <p className="text-white text-2xl font-bold">${calculateEstimatedFee()}</p>
              </div>
            </div>

            <div>
              <label className="block text-white mb-2">Clearance Request Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={20}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              />
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Clearance Request</span>
            </button>
            <button
              type="button"
              className="px-6 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Save Draft</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}