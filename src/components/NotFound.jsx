import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import NotFoundArt from "@/components/NotFoundArt";

export function NotFound({ children }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16 text-center text-foreground">
      <NotFoundArt className="w-full max-w-xl" />
      <h1 className="ff-display mt-4 text-3xl sm:text-4xl">Yep, that notebook's right... here?</h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        {children ?? "The page you were looking for can't be found. This may be because it has moved, or does not exist."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" onClick={() => window.history.back()}>
          Go back
        </Button>
        <Button asChild>
          <Link to="/">Start over</Link>
        </Button>
      </div>
    </div>
  );
}