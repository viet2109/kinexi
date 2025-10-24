import type { HTMLAttributes } from "react";

interface AuthDividerProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
}

function AuthDivider({ label, className = "", ...rest }: AuthDividerProps) {
  return (
    <div className={`relative flex justify-center text-center ${className}`.trim()} {...rest}>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border/60"
      />
      <span className="relative inline-block bg-card/90 px-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export default AuthDivider;
