import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-start justify-center px-5 md:px-10">
      <h1 className="font-wide max-w-4xl text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.04em]">
        This page isn&apos;t on the map.
      </h1>
      <p className="mb-8 mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
        It may have moved, or the link may be wrong.
      </p>
      <Button size="lg" asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
