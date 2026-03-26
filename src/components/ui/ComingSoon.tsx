import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface ComingSoonProps {
  category: string;
  icon: React.ReactNode;
}

export function ComingSoon({ category, icon }: ComingSoonProps) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center py-20">
      <div className="mb-6 text-violet">{icon}</div>
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
        {category} Releases
      </h1>
      <p className="mt-2 text-xl text-violet font-display font-bold">
        Coming Soon
      </p>
      <p className="mt-4 max-w-md text-muted">
        We&apos;re working on bringing you the best {category.toLowerCase()} release
        calendar. Be the first to know when we launch.
      </p>

      <NewsletterForm
        className="mx-auto mt-8 max-w-sm"
        buttonText="Notify Me"
        inputClassName="border-border bg-card focus:border-violet focus:ring-violet/20"
      />

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 text-sm text-muted hover:text-violet transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </Container>
  );
}
