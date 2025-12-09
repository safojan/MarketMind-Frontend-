'use client';

import { use } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CompetitorsPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Competitor Monitoring</h1>
        <p className="text-muted-foreground">Activity detection and threat assessment</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No competitor activities detected. Configure monitoring sources to track competitors.</p>
        </CardContent>
      </Card>
    </div>
  );
}
