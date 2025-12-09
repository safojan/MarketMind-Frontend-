"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Code } from "lucide-react";

interface DebugPanelProps {
  title: string;
  data: any;
}

export function DebugPanel({ title, data }: DebugPanelProps) {
  const [isOpen, setIsOpen] = useState(true); // Open by default

  if (!data) return null;

  return (
    <Card className="border-2 border-primary/30 bg-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Code className="h-5 w-5 text-primary" />
            {title}
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="h-8 gap-1"
          >
            {isOpen ? (
              <>
                <ChevronUp className="h-4 w-4" />
                Hide
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                Show
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      {isOpen && (
        <CardContent>
          <pre className="max-h-[600px] overflow-auto rounded-md bg-slate-900 p-4 text-sm text-slate-50">
            {JSON.stringify(data, null, 2)}
          </pre>
        </CardContent>
      )}
    </Card>
  );
}
