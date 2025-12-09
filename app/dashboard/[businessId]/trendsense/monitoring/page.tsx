'use client';

import { use } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MonitoringPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Monitoring & Alerts</h1>
        <p className="text-muted-foreground">Real-time monitoring with customizable alerts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alert Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Configure custom alerts and notifications for market changes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
