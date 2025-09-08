import React, { useState } from 'react';
import { DollarSign, Clock, Check, AlertTriangle, CreditCard, Coins } from 'lucide-react';

export function InvoiceList({ invoices, setInvoices, samples, onPayment }) {
  const [payingInvoice, setPayingInvoice] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <Check className="w-4 h-4 text-green-400" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'overdue':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-400/20 text-green-400 border-green-400/30';
      case 'pending':
        return 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30';
      case 'overdue':
        return 'bg-red-400/20 text-red-400 border-red-400/30';
      default:
        return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
    }
  };

  const getSampleName = (sampleId) => {
    const sample = samples.find(s => s.id === sampleId);
    return sample ? sample.name : 'Unknown Sample';
  };

  const handlePayment = async (invoice) => {
    setPayingInvoice(invoice.id);
    try {
      await onPayment();
      // Update invoice status to paid
      setInvoices(prev => prev.map(inv => 
        inv.id === invoice.id 
          ? { ...inv, status: 'paid' }
          : inv
      ));
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setPayingInvoice(null);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="text-left p-4 text-white/80 font-medium">Invoice ID</th>
              <th className="text-left p-4 text-white/80 font-medium">Sample</th>
              <th className="text-left p-4 text-white/80 font-medium">Amount</th>
              <th className="text-left p-4 text-white/80 font-medium">Status</th>
              <th className="text-left p-4 text-white/80 font-medium">Due Date</th>
              <th className="text-left p-4 text-white/80 font-medium">Payment Method</th>
              <th className="text-left p-4 text-white/80 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t border-white/10 hover:bg-white/5 transition-colors">
                <td className="p-4 text-white/80 font-mono">#{invoice.id}</td>
                <td className="p-4 text-white/80">{getSampleName(invoice.sampleId)}</td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    <span className="text-white font-medium">{invoice.amount}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full border text-xs font-medium ${getStatusColor(invoice.status)}`}>
                    {getStatusIcon(invoice.status)}
                    <span className="capitalize">{invoice.status}</span>
                  </span>
                </td>
                <td className="p-4 text-white/80">{invoice.dueDate}</td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    {invoice.paymentMethod === 'crypto' ? (
                      <Coins className="w-4 h-4 text-accent" />
                    ) : (
                      <CreditCard className="w-4 h-4 text-blue-400" />
                    )}
                    <span className="text-white/80 capitalize">{invoice.paymentMethod}</span>
                  </div>
                </td>
                <td className="p-4">
                  {invoice.status === 'pending' && (
                    <button
                      onClick={() => handlePayment(invoice)}
                      disabled={payingInvoice === invoice.id}
                      className="bg-accent text-white px-3 py-1 rounded-lg hover:bg-accent/90 transition-colors text-sm disabled:opacity-50"
                    >
                      {payingInvoice === invoice.id ? 'Processing...' : 'Pay Now'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}