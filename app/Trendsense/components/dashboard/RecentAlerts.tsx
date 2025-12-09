'use client';

import { AlertTriangle, TrendingUp, Zap } from 'lucide-react';

export default function RecentAlerts() {
  const alerts = [
    {
      id: 1,
      type: 'opportunity',
      title: 'High-Priority Opportunity Detected',
      description: 'Sustainable fashion trend showing 45% growth in engagement',
      time: '5 minutes ago',
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      id: 2,
      type: 'trend',
      title: 'Emerging Trend Alert',
      description: 'AI-powered productivity tools gaining momentum',
      time: '23 minutes ago',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      id: 3,
      type: 'warning',
      title: 'Competitive Activity',
      description: 'Competitor launched new marketing campaign',
      time: '1 hour ago',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div key={alert.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className={`p-2 ${alert.bgColor} rounded-lg flex-shrink-0`}>
                <Icon className={`h-5 w-5 ${alert.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
              </div>
            </div>
          );
        })}
      </div>
      <button className="w-full mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium">
        View all activity →
      </button>
    </div>
  );
}
