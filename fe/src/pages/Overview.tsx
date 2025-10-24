import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  LineChart,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { ROUTE_PATHS } from "@/app/routes/paths";

interface FeatureCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

interface Metric {
  label: string;
  value: string;
  caption: string;
}

function Overview() {
  const navigate = useNavigate();

  const features = useMemo<FeatureCard[]>(
    () => [
      {
        icon: Sparkles,
        title: "Curated circles",
        description:
          "Build vibrant spaces with modular content blocks, live stages, and collaborative boards tailored to every community style.",
      },
      {
        icon: MessageSquareHeart,
        title: "Human-first conversations",
        description:
          "Guide healthier discussions with AI-assisted moderation, sentiment cues, and celebratory moments when connections spark.",
      },
      {
        icon: ShieldCheck,
        title: "Trust by design",
        description:
          "Adaptive privacy layers, verified profiles, and granular role controls keep your members safe and in control.",
      },
      {
        icon: LineChart,
        title: "Insights that inspire",
        description:
          "Track the pulse of your network with story-driven analytics, growth rituals, and actionable nudges every Monday.",
      },
    ],
    []
  );

  const testimonials = useMemo<Testimonial[]>(
    () => [
      {
        quote:
          "Kinexi helped our creative collective blossom. Engagement is up 3x without sacrificing intention or belonging.",
        name: "Amelia Nguyen",
        role: "Founder @ Studio Hikari",
      },
      {
        quote:
          "Finally, a social platform that listens. Our wellness circles feel calmer, kinder, and more alive than ever.",
        name: "Jonah Patel",
        role: "Community Lead @ breathe+",
      },
    ],
    []
  );

  const metrics = useMemo<Metric[]>(
    () => [
      {
        label: "Communities launched",
        value: "12k+",
        caption: "From micro-neighborhoods to global movements",
      },
      {
        label: "Avg. weekly resonance",
        value: "87%",
        caption: "Members returning for meaningful touchpoints",
      },
      {
        label: "Moderation confidence",
        value: "96%",
        caption: "Conversations kept safe without friction",
      },
    ],
    []
  );

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25" />
        <div className="absolute right-[8%] top-[35%] h-72 w-72 rounded-full bg-secondary/20 blur-3xl dark:bg-secondary/30" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="container flex flex-col gap-10 pb-20 pt-6 md:flex-row md:items-center md:gap-16"
      >
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/80 px-4 py-2 text-sm text-muted-foreground shadow-soft backdrop-blur">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            Kinexi beta is live — craft your next community now.
          </div>

          <div className="space-y-6">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Shape meaningful social spaces that feel alive every day.
            </h1>
            <p className="text-balance text-lg text-muted-foreground sm:text-xl">
              Kinexi blends storytelling, rituals, and adaptive insights so your members feel seen, not broadcast to. Launch in minutes, nurture for the long run.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(ROUTE_PATHS.REGISTER)}
              className="btn btn-primary shadow-strong"
            >
              Create your space
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate(ROUTE_PATHS.LOGIN)}
              className="btn btn-ghost"
            >
              I already have an account
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-border/60 bg-card/70 p-4 text-sm shadow-soft backdrop-blur"
              >
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-foreground">{metric.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{metric.caption}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-1"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 shadow-strong backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-secondary/10 to-secondary/10" />
            <div className="relative flex flex-col gap-5 p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Live momentum</p>
                  <p className="text-2xl font-semibold">Creator Circle</p>
                </div>
                <span className="rounded-full bg-accent/20 px-3 py-1 text-xs text-accent-foreground">
                  +38% this week
                </span>
              </div>
              <div className="grid gap-3 text-sm">
                <div className="flex items-center justify-between rounded-lg bg-background/60 px-4 py-3">
                  <span className="font-medium">Morning ritual</span>
                  <span className="text-muted-foreground">160 members checked-in</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-background/60 px-4 py-3">
                  <span className="font-medium">Story threads</span>
                  <span className="text-muted-foreground">42 new sparks</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-background/60 px-4 py-3">
                  <span className="font-medium">Wellbeing pulse</span>
                  <span className="text-muted-foreground">92% thriving</span>
                </div>
              </div>
              <div className="rounded-xl bg-background/70 p-6">
                <p className="text-sm text-muted-foreground">Today&apos;s nudge</p>
                <p className="mt-2 text-lg font-semibold">
                  Celebrate your top connectors with a gratitude spotlight.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        id="features"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="container space-y-8 pb-20"
      >
        <div className="space-y-3">
          <p className="text-sm font-medium text-primary">Built for community catalysts</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to grow with care</h2>
          <p className="max-w-2xl text-muted-foreground">
            Kinexi gives you dynamic tools to launch faster, moderate with ease, and keep your community energized through rituals, stories, and shared purpose.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-6 shadow-soft transition hover:border-primary/40 hover:shadow-strong"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex flex-col gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <feature.icon className="h-5 w-5" />
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(ROUTE_PATHS.REGISTER)}
                  className="mt-auto inline-flex items-center text-sm font-medium text-primary transition hover:text-primary/80"
                >
                  Explore in beta
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="community"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="container grid gap-10 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
      >
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Turning sparks into belonging
          </h2>
          <p className="text-muted-foreground">
            Communities thrive when members feel welcome, understood, and energized. Kinexi brings gentle automation and beautifully crafted rituals to every touchpoint—without ever replacing the human heart of your network.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-border/70 bg-card/80 p-5 shadow-soft">
              <div className="flex items-start gap-3">
                <Users className="mt-1 h-5 w-5 text-secondary" />
                <div>
                  <p className="text-sm font-medium text-secondary">Members feel seen</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Intelligent nudges surface quieter voices and pair members who should meet.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border/70 bg-card/80 p-5 shadow-soft">
              <div className="flex items-start gap-3">
                <MessageSquareHeart className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-primary">Conversations stay kind</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Moderation copilots support your hosts with context-aware guidance in real time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 rounded-2xl border border-border/60 bg-card/80 p-8 shadow-strong">
          <h3 className="text-xl font-semibold">What community leaders are saying</h3>
          <div className="space-y-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="space-y-3">
                <p className="text-lg text-foreground">“{testimonial.quote}”</p>
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="container pb-10"
      >
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/15 via-background to-secondary/20 p-8 text-center shadow-strong">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_rgba(255,255,255,0))] dark:bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.35),_rgba(15,23,42,0))]" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to host a kinder kind of network?
            </h2>
            <p className="text-muted-foreground">
              Join Kinexi beta and co-create the future of intentional social platforms. Your members will thank you.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate(ROUTE_PATHS.REGISTER)}
                className="btn btn-primary shadow-strong"
              >
                Request beta invite
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTE_PATHS.LOGIN)}
                className="btn btn-ghost"
              >
                I&apos;m already hosting
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default Overview;
