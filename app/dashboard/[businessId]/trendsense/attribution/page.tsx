'use client';

import { use } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AttributionPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Marketing Attribution</h1>
        <p className="text-muted-foreground">Meridian MMM for causal uplift attribution and budget optimization</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attribution Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Marketing attribution and ROI tracking coming soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
