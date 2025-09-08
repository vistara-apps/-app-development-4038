import React, { useState } from 'react';
import { X, DollarSign, Calendar, CreditCard, Coins } from 'lucide-react';

export function CreateInvoice({ samples, onClose, onCreate }) {
  const [formData, setFormData] = useState({
    sampleId: '',
    amount: '',
    dueDate: '',
    paymentMethod: 'crypto',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newInvoice = {
      ...formData,
      amount: parseFloat(formData.amount),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    onCreate(newInvoice);
  };

  const clearedSamples = samples.filter(sample => sample.status === 'cleared');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 max-w-2xl w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">Create Invoice</h3>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white mb-2">Sample</label>
            <select
              value={formData.sampleId}
              onChange={(e) => setFormData({ ...formData, sampleId: e.target.value })}
              required
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">Select a cleared sample</option>
              {clearedSamples.map((sample) => (
                <option key={sample.id} value={sample.id}>
                  {sample.name} - {sample.originalTrack}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white mb-2">Amount ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-white mb-2">Due Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-white mb-2">Payment Method</label>
            <div className="grid grid-cols-2 gap-4">
              <label className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.paymentMethod === 'crypto'
                  ? 'border-accent bg-accent/20'
                  : 'border-white/20 hover:border-white/40'
              }`}>
                <input
                  type="radio"
                  value="crypto"
                  checked={formData.paymentMethod === 'crypto'}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="sr-only"
                />
                <Coins className="w-5 h-5 text-accent" />
                <span className="text-white">Crypto</span>
              </label>
              <label className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.paymentMethod === 'fiat'
                  ? 'border-accent bg-accent/20'
                  : 'border-white/20 hover:border-white/40'
              }`}>
                <input
                  type="radio"
                  value="fiat"
                  checked={formData.paymentMethod === 'fiat'}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="sr-only"
                />
                <CreditCard className="w-5 h-5 text-blue-400" />
                <span className="text-white">Fiat</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-white mb-2">Notes (Optional)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              placeholder="Additional notes for this invoice..."
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Create Invoice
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