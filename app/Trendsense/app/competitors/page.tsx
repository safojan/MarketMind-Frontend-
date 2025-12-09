'use client';

import { useEffect, useState } from 'react';

interface CompetitorActivity {
  id: string;
  competitor_name: string;
  activity_type: string;
  description: string;
  threat_level: string;
  detected_at: string;
}

export default function CompetitorsPage() {
  const [activities, setActivities] = useState<CompetitorActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchActivities() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        const response = await fetch(`${API_BASE_URL}/api/v1/competitors/activities?limit=20`);

        if (!response.ok) {
          // If endpoint doesn't exist (404), just show empty state
          if (response.status === 404) {
            setActivities([]);
            return;
          }
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        // Handle both array response and wrapped object response
        const activitiesData = Array.isArray(data) ? data : (data.activities || data.data || []);
        setActivities(Array.isArray(activitiesData) ? activitiesData : []);
      } catch (err) {
        // Only show error for real errors, not 404s
        if (err instanceof Error && !err.message.includes('Not Found')) {
          setError(err.message);
        } else {
          setActivities([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchActivities();
  }, []);

  const getThreatColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'high': return 'text-danger bg-danger/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Competitor Monitoring</h1>
        <p className="text-muted-foreground">Loading competitor activities...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Competitor Monitoring</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Competitor Monitoring</h1>
      <p className="text-muted-foreground mb-8">Activity detection and threat assessment</p>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activities</h2>
        {activities.length === 0 ? (
          <p className="text-muted-foreground">No competitor activities detected. Configure monitoring sources to track competitors.</p>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{activity.competitor_name}</h3>
                    <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded mt-1">
                      {activity.activity_type}
                    </span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${getThreatColor(activity.threat_level)}`}>
                    {activity.threat_level} threat
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                <div className="text-xs text-muted-foreground">
                  Detected: {new Date(activity.detected_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
