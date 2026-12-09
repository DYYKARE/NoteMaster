import { Link } from "@tanstack/react-router";
import Brand from "@/components/brand/Brand";
import { useAuth } from "@/lib/AuthContext";

export default function SiteNav() {
  const { isAuthenticated, isLoadingAuth } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="ff-container flex h-16 items-center justify-between gap-6">
        <Link to="/" aria-label="NoteMaster home" className="shrink-0">
          <Brand />
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#workspace" className="transition-colors hover:text-foreground">
            Workspace
          </a>
          <a href="#studio" className="transition-colors hover:text-foreground">
            Studio
          </a>
          <a href="#how" className="transition-colors hover:text-foreground">
            How it works
          </a>
        </nav>

        <div className="flex items-center gap-1.5">
          {!isLoadingAuth && isAuthenticated ? (
            <Link
              to="/notebooks"
              className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Open notebooks
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                Start free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}