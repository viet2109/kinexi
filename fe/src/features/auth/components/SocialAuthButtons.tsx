import { Github, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

export type SocialProvider = "google" | "github";

interface SocialAuthButtonsProps {
  onSelect?: (provider: SocialProvider) => void;
  disabled?: boolean;
  className?: string;
  loadingProvider?: SocialProvider | null;
}

const GOOGLE_ICON_COLORS = {
  blue: "#4285F4",
  red: "#EA4335",
  yellow: "#FBBC04",
  green: "#34A853",
};

const GoogleIcon = () => (
  <svg
    aria-hidden
    focusable="false"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <path
      d="M17.64 9.2045c0-.6395-.0573-1.2518-.1636-1.8363H9v3.4713h4.8436c-.209 1.125-.8427 2.0796-1.7945 2.7204v2.259h2.9086c1.7018-1.5668 2.6823-3.8745 2.6823-6.6144Z"
      fill={GOOGLE_ICON_COLORS.blue}
    />
    <path
      d="M9 18c2.43 0 4.4673-.8062 5.9563-2.1808l-2.9086-2.259c-.8063.54-1.8372.8598-3.0477.8598-2.3445 0-4.3309-1.5845-5.0396-3.7176H.957031v2.3314C2.43853 15.9823 5.48103 18 9 18Z"
      fill={GOOGLE_ICON_COLORS.green}
    />
    <path
      d="M3.96094 10.7034c-.18-.54-.2829-1.1161-.2829-1.7034s.1029-1.1634.2829-1.7034V4.96533H.957422C.34725 6.17583 0 7.54843 0 9.00003c0 1.4516.34725 2.8241.957422 4.0346l3.003518-2.3312Z"
      fill={GOOGLE_ICON_COLORS.yellow}
    />
    <path
      d="M9 3.56042c1.3218 0 2.5113.4545 3.4458 1.3464l2.5841-2.5841C13.4645.892516 11.4273 0 9 0 5.48153 0 2.43903 2.01769.957031 4.96533l3.003909 2.3314C4.67716 5.16388 6.66141 3.56042 9 3.56042Z"
      fill={GOOGLE_ICON_COLORS.red}
    />
  </svg>
);

type SocialButtonConfig = {
  id: SocialProvider;
  label: string;
  icon: ReactNode;
};

const SOCIAL_PROVIDERS: SocialButtonConfig[] = [
  {
    id: "google",
    label: "Continue with Google",
    icon: <GoogleIcon />,
  },
  {
    id: "github",
    label: "Continue with GitHub",
    icon: <Github className="h-5 w-5" aria-hidden />,
  },
];

function SocialAuthButtons({
  onSelect,
  disabled = false,
  className = "",
  loadingProvider = null,
}: SocialAuthButtonsProps) {
  const isBusy = disabled || Boolean(loadingProvider);

  return (
    <div className={`space-y-3 ${className}`.trim()}>
      {SOCIAL_PROVIDERS.map((provider) => (
        <button
          key={provider.id}
          type="button"
          aria-label={provider.label}
          onClick={() => {
            if (!isBusy) {
              onSelect?.(provider.id);
            }
          }}
          disabled={isBusy}
          aria-busy={loadingProvider === provider.id}
          className={`btn btn-ghost w-full justify-center gap-3 rounded-xl border border-border/60 bg-background/95 px-4 py-3 text-sm font-semibold transition hover:bg-muted disabled:pointer-events-none disabled:opacity-60 ${
            loadingProvider === provider.id ? "cursor-progress" : ""
          }`.trim()}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-foreground">
            {loadingProvider === provider.id ? (
              <Loader2 size={16} className="text-current animate-spin" />
            ) : (
              provider.icon
            )}
          </span>

          <span className="text-left text-sm leading-tight">
            {loadingProvider === provider.id
              ? "Redirecting..."
              : provider.label}
          </span>
        </button>
      ))}
    </div>
  );
}

export default SocialAuthButtons;
