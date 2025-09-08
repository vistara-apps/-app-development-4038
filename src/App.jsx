import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SampleManager } from './components/SampleManager';
import { ClearanceWorkflow } from './components/ClearanceWorkflow';
import { InvoiceManager } from './components/InvoiceManager';
import { Settings } from './components/Settings';

function App() {
  const { isConnected } = useAccount();
  const [activeView, setActiveView] = useState('dashboard');
  const [samples, setSamples] = useState([]);
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    // Mock data initialization
    setSamples([
      {
        id: 1,
        name: 'Beat Sample 01',
        originalTrack: 'Classic Soul Track',
        artist: 'The Legends',
        status: 'pending',
        uploadDate: '2024-01-15',
        duration: '0:15',
        rightsHolder: 'Universal Music Group'
      },
      {
        id: 2,
        name: 'Vocal Chop',
        originalTrack: 'R&B Classic',
        artist: 'Smooth Voices',
        status: 'cleared',
        uploadDate: '2024-01-10',
        duration: '0:08',
        rightsHolder: 'Sony Music'
      }
    ]);

    setInvoices([
      {
        id: 1,
        sampleId: 1,
        amount: 150,
        status: 'paid',
        dueDate: '2024-02-15',
        paymentMethod: 'crypto'
      },
      {
        id: 2,
        sampleId: 2,
        amount: 300,
        status: 'pending',
        dueDate: '2024-02-20',
        paymentMethod: 'fiat'
      }
    ]);
  }, []);

  if (!isConnected) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="glass-effect rounded-lg p-8 text-center max-w-md mx-4">
          <h1 className="text-4xl font-bold text-white mb-4">SampleSafe</h1>
          <p className="text-white/80 mb-6">Clear music samples legally, get paid hassle-free.</p>
          <p className="text-white/60 text-sm">Please connect your wallet to get started</p>
        </div>
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard samples={samples} invoices={invoices} />;
      case 'samples':
        return <SampleManager samples={samples} setSamples={setSamples} />;
      case 'clearance':
        return <ClearanceWorkflow samples={samples} setSamples={setSamples} />;
      case 'invoices':
        return <InvoiceManager invoices={invoices} setInvoices={setInvoices} samples={samples} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard samples={samples} invoices={invoices} />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="flex h-screen">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-auto p-6">
            {renderActiveView()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;