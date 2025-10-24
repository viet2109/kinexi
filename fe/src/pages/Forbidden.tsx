import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, LockKeyhole, ShieldAlert } from "lucide-react";

import { ROUTE_PATHS } from "@/app/routes/paths";

function Forbidden() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[12%] h-72 w-72 rounded-full bg-primary/10 blur-3xl dark:bg-primary/20" />
        <div className="absolute right-[16%] top-[30%] h-64 w-64 rounded-full bg-secondary/10 blur-3xl dark:bg-secondary/20" />
        <div className="absolute bottom-[-5rem] left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px] dark:bg-accent/25" />
      </div>

      <main className="container flex flex-1 flex-col items-center justify-center py-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground shadow-soft backdrop-blur"
        >
          <ShieldAlert className="h-4 w-4 text-destructive" />
          Access restricted
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-center text-6xl font-semibold tracking-tight sm:text-7xl"
        >
          403
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-center text-lg text-muted-foreground"
        >
          You do not have the required permissions to enter this Kinexi space. Reach out to your community guide or switch to an account with the right access.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link to={ROUTE_PATHS.HOME} className="btn btn-primary flex items-center gap-2 shadow-strong">
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
          <Link to={ROUTE_PATHS.LOGIN} className="btn btn-ghost flex items-center gap-2">
            <LockKeyhole className="h-4 w-4" />
            Switch account
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 w-full max-w-3xl rounded-3xl border border-border/70 bg-card/70 p-8 shadow-soft backdrop-blur"
        >
          <h2 className="text-xl font-semibold">How to regain access</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
              Double-check the invite link or membership status for this circle.
            </li>
            <li className="flex gap-2">
              <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
              Ask the host to update your role or send a new invitation.
            </li>
            <li className="flex gap-2">
              <ArrowRight className="mt-[2px] h-4 w-4 text-primary" />
              Contact Kinexi support if this restriction feels unexpected.
            </li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}

export default Forbidden;
