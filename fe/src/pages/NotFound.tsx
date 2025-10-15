import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Compass, Home as HomeIcon, Sparkles } from "lucide-react";

import { ROUTE_PATHS } from "@/app/routes/paths";

function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[12%] top-[10%] h-72 w-72 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25" />
        <div className="absolute right-[18%] top-[32%] h-64 w-64 rounded-full bg-secondary/15 blur-3xl dark:bg-secondary/25" />
        <div className="absolute bottom-[-6rem] left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px] dark:bg-accent/30" />
      </div>

      <main className="container flex flex-1 flex-col items-center justify-center py-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground shadow-soft backdrop-blur"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          Page not found
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-center text-6xl font-semibold tracking-tight sm:text-7xl"
        >
          404
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-center text-lg text-muted-foreground"
        >
          The page you&apos;re seeking may have moved, been renamed, or simply never existed. Let&apos;s guide you back to thriving Kinexi spaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link to={ROUTE_PATHS.HOME} className="btn btn-primary flex items-center gap-2 shadow-strong">
            <HomeIcon className="h-4 w-4" />
            Back to home
          </Link>
          <Link to={ROUTE_PATHS.LOGIN} className="btn btn-ghost flex items-center gap-2">
            <Compass className="h-4 w-4" />
            Explore your circles
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid w-full max-w-4xl gap-6 rounded-3xl border border-border/70 bg-card/70 p-8 shadow-soft backdrop-blur sm:grid-cols-2"
        >
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">Why am I seeing this?</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
                The link might be out of date or mistyped.
              </li>
              <li className="flex gap-2">
                <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
                You could be trying to reach a private circle without access.
              </li>
              <li className="flex gap-2">
                <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
                The content may have been archived by its hosts.
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">What can I do?</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
                Return to your dashboard to pick up your latest rituals.
              </li>
              <li className="flex gap-2">
                <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
                Invite members to join a new circle that fits your vibe.
              </li>
              <li className="flex gap-2">
                <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
                Reach out to Kinexi support if you believe this route should exist.
              </li>
            </ul>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default NotFound;
