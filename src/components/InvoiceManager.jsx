import React, { useState } from 'react';
import { Plus, DollarSign, Clock, Check, AlertTriangle } from 'lucide-react';
import { InvoiceList } from './InvoiceList';
import { CreateInvoice } from './CreateInvoice';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function InvoiceManager({ invoices, setInvoices, samples }) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { createSession } = usePaymentContext();

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${invoices.reduce((acc, inv) => acc + inv.amount, 0)}`,
      icon: DollarSign,
      color: 'text-green-400'
    },
    {
      title: 'Paid Invoices',
      value: invoices.filter(inv => inv.status === 'paid').length,
      icon: Check,
      color: 'text-green-400'
    },
    {
      title: 'Pending',
      value: invoices.filter(inv => inv.status === 'pending').length,
      icon: Clock,
      color: 'text-yellow-400'
    },
    {
      title: 'Overdue',
      value: invoices.filter(inv => inv.status === 'overdue').length,
      icon: AlertTriangle,
      color: 'text-red-400'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-white mb-4 sm:mb-0">Invoice Management</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Invoice</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {showCreateForm && (
        <CreateInvoice
          samples={samples}
          onClose={() => setShowCreateForm(false)}
          onCreate={(newInvoice) => {
            setInvoices([...invoices, { ...newInvoice, id: Date.now() }]);
            setShowCreateForm(false);
          }}
        />
      )}

      <InvoiceList 
        invoices={invoices} 
        setInvoices={setInvoices}
        samples={samples}
        onPayment={createSession}
      />
    </div>
  );
}