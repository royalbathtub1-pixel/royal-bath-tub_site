import { ErrorComponent, Link, rootRouteId, useMatch, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function DefaultCatchBoundary({ error }) {
  const router = useRouter();
  const isRoot = useMatch({ strict: false, select: (state) => state.id === rootRouteId });

  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="eyebrow">Something went wrong</p>
      <div className="max-w-xl text-left">
        <ErrorComponent error={error} />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => router.invalidate()}>
          Try again
        </Button>
        <Button asChild>
          {isRoot ? (
            <Link to="/">Home</Link>
          ) : (
            <Link
              to="/"
              onClick={(e) => {
                e.preventDefault();
                window.history.back();
              }}
            >
              Go back
            </Link>
          )}
        </Button>
      </div>
    </div>
  );
}
