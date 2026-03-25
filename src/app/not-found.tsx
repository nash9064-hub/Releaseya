import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Gamepad2, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center py-20">
      <Gamepad2 className="h-16 w-16 text-violet mb-4" />
      <h1 className="font-display text-6xl font-extrabold text-violet">404</h1>
      <h2 className="mt-2 font-display text-2xl font-bold">Game Over</h2>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Maybe
        the game got delayed?
      </p>
      <Link href="/" className="mt-8">
        <Button>
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </Link>
    </Container>
  );
}
