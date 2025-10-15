import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { ROUTE_PATHS } from "@/app/routes/paths";
import images from "@/assets/images";

interface Props {
  children: ReactNode;
}

function DefaultLayout(props: Props) {
  const { children } = props;

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-5rem] h-80 w-80 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl dark:bg-primary/25" />
        <div className="absolute right-[10%] top-1/3 h-64 w-64 rounded-full bg-secondary/20 blur-3xl dark:bg-secondary/25" />
        <div className="absolute bottom-[-4rem] left-[12%] h-72 w-72 rounded-full bg-accent/25 blur-3xl dark:bg-accent/30" />
      </div>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-3 text-sm font-semibold">
              <img
                src={images.logo}
                alt="Kinexi logo"
                className="h-10 w-10 object-contain"
                loading="lazy"
              />
            <div className="flex flex-col leading-none">
              <span className="text-base font-semibold tracking-tight">Kinexi</span>
              <span className="text-xs text-muted-foreground">Where communities grow</span>
            </div>
          </Link>

          <nav className="flex items-center gap-2 text-sm font-medium">
            <Link to={ROUTE_PATHS.LOGIN} className="btn btn-ghost">
              Sign in
            </Link>
            <Link to={ROUTE_PATHS.REGISTER} className="btn btn-primary shadow-soft">
              Join Kinexi
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative pb-16 pt-10">{children}</main>

      <footer className="border-t border-border/60 bg-background/80 py-10 text-sm text-muted-foreground">
        <div className="container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Kinexi. Crafted for meaningful social connections.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to={ROUTE_PATHS.LOGIN} className="hover:text-foreground">
              Sign in
            </Link>
            <Link to={ROUTE_PATHS.REGISTER} className="hover:text-foreground">
              Create account
            </Link>
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <a href="#community" className="hover:text-foreground">
              Community
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default DefaultLayout;
