'use client';

import { useState, useEffect } from 'react';

interface Alert {
  id: string;
  name: string;
  type: 'signal_strength' | 'trend_change' | 'competitor_activity' | 'opportunity' | 'threshold';
  condition: string;
  threshold: number;
  enabled: boolean;
  channels: string[];
  frequency: 'realtime' | 'hourly' | 'daily' | 'weekly';
  lastTriggered?: string;
  triggerCount: number;
}

const ALERT_TYPES = [
  {
    id: 'signal_strength',
    name: 'Signal Strength Alert',
    description: 'Notify when signal strength exceeds threshold',
    icon: '📡',
  },
  {
    id: 'trend_change',
    name: 'Trend Change Alert',
    description: 'Notify when significant trend changes detected',
    icon: '📈',
  },
  {
    id: 'competitor_activity',
    name: 'Competitor Activity',
    description: 'Notify when competitor activity detected',
    icon: '🎯',
  },
  {
    id: 'opportunity',
    name: 'New Opportunity',
    description: 'Notify when high-score opportunities identified',
    icon: '💡',
  },
  {
    id: 'threshold',
    name: 'Custom Threshold',
    description: 'Custom metric threshold alerts',
    icon: '⚙️',
  },
];

const NOTIFICATION_CHANNELS = [
  { id: 'email', name: 'Email', icon: '📧' },
  { id: 'slack', name: 'Slack', icon: '💬' },
  { id: 'webhook', name: 'Webhook', icon: '🔗' },
  { id: 'in_app', name: 'In-App', icon: '🔔' },
];

const DEFAULT_ALERTS: Alert[] = [
  {
    id: '1',
    name: 'High Signal Strength',
    type: 'signal_strength',
    condition: 'Signal strength > 0.8',
    threshold: 0.8,
    enabled: true,
    channels: ['email', 'in_app'],
    frequency: 'realtime',
    lastTriggered: new Date(Date.now() - 3600000).toISOString(),
    triggerCount: 12,
  },
  {
    id: '2',
    name: 'Competitor Product Launch',
    type: 'competitor_activity',
    condition: 'New product announcement detected',
    threshold: 0,
    enabled: true,
    channels: ['slack', 'email'],
    frequency: 'realtime',
    lastTriggered: new Date(Date.now() - 86400000 * 2).toISOString(),
    triggerCount: 3,
  },
  {
    id: '3',
    name: 'Opportunity Score > 70',
    type: 'opportunity',
    condition: 'Opportunity score exceeds 70%',
    threshold: 70,
    enabled: false,
    channels: ['email'],
    frequency: 'daily',
    triggerCount: 0,
  },
];

export default function AlertsSettingsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(DEFAULT_ALERTS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingAlert, setEditingAlert] = useState<Alert | null>(null);
  const [saving, setSaving] = useState(false);

  // New alert form state
  const [newAlert, setNewAlert] = useState({
    name: '',
    type: 'signal_strength' as Alert['type'],
    threshold: 0.8,
    channels: ['in_app'] as string[],
    frequency: 'realtime' as Alert['frequency'],
  });

  const handleToggleAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === alertId ? { ...alert, enabled: !alert.enabled } : alert))
    );
  };

  const handleDeleteAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
  };

  const handleCreateAlert = () => {
    const alert: Alert = {
      id: Date.now().toString(),
      name: newAlert.name || `${ALERT_TYPES.find((t) => t.id === newAlert.type)?.name}`,
      type: newAlert.type,
      condition: `Threshold: ${newAlert.threshold}`,
      threshold: newAlert.threshold,
      enabled: true,
      channels: newAlert.channels,
      frequency: newAlert.frequency,
      triggerCount: 0,
    };

    setAlerts((prev) => [...prev, alert]);
    setShowCreateModal(false);
    setNewAlert({
      name: '',
      type: 'signal_strength',
      threshold: 0.8,
      channels: ['in_app'],
      frequency: 'realtime',
    });
  };

  const handleChannelToggle = (channelId: string) => {
    setNewAlert((prev) => ({
      ...prev,
      channels: prev.channels.includes(channelId)
        ? prev.channels.filter((c) => c !== channelId)
        : [...prev.channels, channelId],
    }));
  };

  const getAlertTypeInfo = (type: Alert['type']) => {
    return ALERT_TYPES.find((t) => t.id === type);
  };

  const formatLastTriggered = (date?: string) => {
    if (!date) return 'Never';
    const d = new Date(date);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString();
  };

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Alert Settings</h1>
        <p className="text-muted-foreground">Configure notifications for market signals and opportunities</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Total Alerts</div>
          <div className="text-2xl font-bold">{alerts.length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Active</div>
          <div className="text-2xl font-bold text-green-500">{alerts.filter((a) => a.enabled).length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Triggered Today</div>
          <div className="text-2xl font-bold text-blue-500">
            {alerts.reduce((sum, a) => sum + (a.triggerCount > 0 ? 1 : 0), 0)}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Total Triggers</div>
          <div className="text-2xl font-bold">{alerts.reduce((sum, a) => sum + a.triggerCount, 0)}</div>
        </div>
      </div>

      {/* Create Alert Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Configured Alerts</h2>
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          + Create Alert
        </button>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => {
          const typeInfo = getAlertTypeInfo(alert.type);
          return (
            <div
              key={alert.id}
              className={`bg-card border rounded-lg p-4 ${
                alert.enabled ? 'border-border' : 'border-border/50 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{typeInfo?.icon}</span>
                  <div>
                    <h3 className="font-medium">{alert.name}</h3>
                    <p className="text-sm text-muted-foreground">{alert.condition}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Frequency: {alert.frequency}</span>
                      <span>|</span>
                      <span>Last triggered: {formatLastTriggered(alert.lastTriggered)}</span>
                      <span>|</span>
                      <span>Total triggers: {alert.triggerCount}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      {alert.channels.map((channel) => {
                        const channelInfo = NOTIFICATION_CHANNELS.find((c) => c.id === channel);
                        return (
                          <span
                            key={channel}
                            className="inline-flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded"
                          >
                            {channelInfo?.icon} {channelInfo?.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleAlert(alert.id)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      alert.enabled ? 'bg-green-500' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        alert.enabled ? 'left-7' : 'left-1'
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteAlert(alert.id)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                    title="Delete alert"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {alerts.length === 0 && (
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <p className="text-muted-foreground">No alerts configured. Create one to get started.</p>
        </div>
      )}

      {/* Create Alert Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 w-full max-w-lg mx-4">
            <h2 className="text-xl font-semibold mb-4">Create New Alert</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="alertName" className="block text-sm font-medium mb-1">
                  Alert Name
                </label>
                <input
                  type="text"
                  id="alertName"
                  value={newAlert.name}
                  onChange={(e) => setNewAlert({ ...newAlert, name: e.target.value })}
                  placeholder="e.g., High Signal Alert"
                  className="w-full bg-background border border-border rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Alert Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {ALERT_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setNewAlert({ ...newAlert, type: type.id as Alert['type'] })}
                      className={`flex items-center gap-2 p-3 border rounded-lg text-left text-sm ${
                        newAlert.type === type.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span>{type.icon}</span>
                      <span>{type.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="threshold" className="block text-sm font-medium mb-1">
                  Threshold Value
                </label>
                <input
                  type="number"
                  id="threshold"
                  value={newAlert.threshold}
                  onChange={(e) => setNewAlert({ ...newAlert, threshold: parseFloat(e.target.value) })}
                  step="0.1"
                  min="0"
                  max="1"
                  className="w-full bg-background border border-border rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Notification Channels</label>
                <div className="flex flex-wrap gap-2">
                  {NOTIFICATION_CHANNELS.map((channel) => (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => handleChannelToggle(channel.id)}
                      className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-sm ${
                        newAlert.channels.includes(channel.id)
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span>{channel.icon}</span>
                      <span>{channel.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="frequency" className="block text-sm font-medium mb-1">
                  Frequency
                </label>
                <select
                  id="frequency"
                  value={newAlert.frequency}
                  onChange={(e) => setNewAlert({ ...newAlert, frequency: e.target.value as Alert['frequency'] })}
                  className="w-full bg-background border border-border rounded px-3 py-2"
                >
                  <option value="realtime">Real-time</option>
                  <option value="hourly">Hourly Digest</option>
                  <option value="daily">Daily Digest</option>
                  <option value="weekly">Weekly Digest</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateAlert}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Create Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
