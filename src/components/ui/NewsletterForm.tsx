"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface NewsletterFormProps {
  buttonText?: string;
  inputClassName?: string;
  buttonClassName?: string;
  className?: string;
}

export function NewsletterForm({
  buttonText = "Subscribe",
  inputClassName = "",
  buttonClassName = "",
  className = "",
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      localStorage.setItem("releaseya-newsletter", email);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className={className}>
        <p className="text-sm font-medium text-neon">
          Thanks! We&apos;ll keep you posted.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-3 sm:flex-row ${className}`}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className={`flex-1 rounded-lg border px-4 py-2.5 text-sm placeholder-muted focus:outline-none focus:ring-2 ${inputClassName}`}
        required
      />
      <Button type="submit" className={buttonClassName}>
        {buttonText}
      </Button>
    </form>
  );
}
