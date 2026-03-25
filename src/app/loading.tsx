import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container className="py-12">
      {/* Hero skeleton */}
      <div className="mb-8 space-y-4">
        <div className="h-4 w-48 animate-pulse rounded bg-card" />
        <div className="h-10 w-80 animate-pulse rounded bg-card" />
        <div className="h-4 w-64 animate-pulse rounded bg-card" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-xl bg-card"
          />
        ))}
      </div>
    </Container>
  );
}
