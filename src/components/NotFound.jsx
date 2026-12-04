import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function NotFound({ children }) {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-5 py-24 text-center">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.95] tracking-[-0.03em]">
        Page not found.
      </h1>
      <p className="max-w-md text-[14px] leading-relaxed text-muted-foreground">
        {children ?? "The page you are looking for does not exist or has moved."}
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => window.history.back()}>
          Go back
        </Button>
        <Button asChild>
          <Link to="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
}
