'use client';

import Link from 'next/link';
import { Plus, RefreshCw, Download, Settings } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    {
      title: 'Add Data Source',
      description: 'Connect new signal source',
      href: '/signals/add',
      icon: Plus,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Refresh Analysis',
      description: 'Update trend analysis',
      href: '/trends/refresh',
      icon: RefreshCw,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Export Report',
      description: 'Download insights report',
      href: '/reports/export',
      icon: Download,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Configure Alerts',
      description: 'Manage notifications',
      href: '/settings/alerts',
      icon: Settings,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
      <div className="space-y-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className={`p-2 ${action.bgColor} rounded-lg`}>
                <Icon className={`h-5 w-5 ${action.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{action.title}</p>
                <p className="text-xs text-gray-600">{action.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
