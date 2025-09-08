import React from 'react';
import { TrendingUp, Music, DollarSign, Clock, BarChart3 } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { ChartCard } from './ChartCard';
import { RecentActivity } from './RecentActivity';

export function Dashboard({ samples, invoices }) {
  const stats = [
    {
      title: 'Total Samples',
      value: samples.length,
      change: '+12%',
      trend: 'up',
      icon: Music
    },
    {
      title: 'Cleared Samples',
      value: samples.filter(s => s.status === 'cleared').length,
      change: '+8%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      title: 'Revenue',
      value: `$${invoices.reduce((acc, inv) => acc + inv.amount, 0)}`,
      change: '+23%',
      trend: 'up',
      icon: DollarSign
    },
    {
      title: 'Pending Clearances',
      value: samples.filter(s => s.status === 'pending').length,
      change: '-5%',
      trend: 'down',
      icon: Clock
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-white mb-4 sm:mb-0">Dashboard</h2>
        <div className="flex space-x-3">
          <select className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-accent">
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Sample Clearance Trends" />
        <ChartCard title="Revenue Overview" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivity samples={samples} invoices={invoices} />
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors">
              Upload New Sample
            </button>
            <button className="w-full bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
              Create Invoice
            </button>
            <button className="w-full bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}