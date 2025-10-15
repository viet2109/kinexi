import type { ReactNode } from "react";
import { motion } from "motion/react";

interface AuthLayoutProps {
  highlight: string;
  title: string;
  description: string;
  children: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
}

function AuthLayout(props: AuthLayoutProps) {
  const { highlight, title, description, children, aside, footer } = props;

  return (
    <section className="relative py-12 md:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[12%] top-[8%] h-64 w-64 rounded-full bg-primary/15 blur-3xl dark:bg-primary/20" />
        <div className="absolute right-[10%] top-[24%] h-72 w-72 rounded-full bg-secondary/15 blur-3xl dark:bg-secondary/20" />
        <div className="absolute bottom-[-6rem] left-1/2 h-[20rem] w-[20rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px] dark:bg-accent/25" />
      </div>

      <div className="container grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center gap-8"
        >
          <span className="inline-flex w-fit items-center justify-center rounded-full border border-border/60 bg-card/80 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground shadow-soft backdrop-blur">
            {highlight}
          </span>
          <div className="space-y-6">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
              {description}
            </p>
          </div>
          <div className="space-y-6 text-sm text-muted-foreground">
            {aside ?? (
              <div className="rounded-2xl border border-border/60 bg-card/80 p-6 shadow-soft">
                <p>
                  Kinexi equips you with tools to host thoughtful communities. Sign in to unlock spaces that feel warm, safe, and alive every day.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="lg:pl-6"
        >
          <div className="rounded-3xl border border-border/60 bg-card/90 p-8 shadow-strong backdrop-blur">
            {children}
            {footer ? <div className="mt-8 border-t border-border/60 pt-6 text-sm text-muted-foreground">{footer}</div> : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AuthLayout;
