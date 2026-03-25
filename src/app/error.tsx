"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center py-20">
      <AlertTriangle className="h-16 w-16 text-amber-400 mb-4" />
      <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
      <p className="mt-3 max-w-md text-muted">
        An unexpected error occurred. This has been logged and we&apos;ll look
        into it.
      </p>
      <Button onClick={reset} className="mt-8">
        <RefreshCw className="h-4 w-4" />
        Try again
      </Button>
    </Container>
  );
}
