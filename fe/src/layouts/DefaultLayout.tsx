import { ROUTE_PATHS } from "@/app/routes/paths";
import type { AppDispatch, RootState } from "@/app/store";
import images from "@/assets/images";
import { logout } from "@/features/auth/slices/authSlice";
import authService from "@/services/auth/auth.service";
import type { AuthenticatedUserDto } from "@/types";
import { showConfirmDialog } from "@/utils/feedback/swal";
import { useMutation } from "@tanstack/react-query";
import {
  Bell,
  ChevronDown,
  Loader2,
  LogOut,
  MessageSquare,
  User,
} from "lucide-react";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { Instance } from "tippy.js";

const LazyPopover = lazy(() => import("@/components/ui/Popover"));

interface HeaderProps {
  isAuthenticated: boolean;
  user: AuthenticatedUserDto | null;
  onSectionLinkClick: (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => void;
  onLogout: () => Promise<void>;
}

interface Props {
  children: ReactNode;
}

function Header(props: HeaderProps) {
  const { isAuthenticated, user, onSectionLinkClick, onLogout } = props;
  const [isAccountPopoverOpen, setAccountPopoverOpen] =
    useState<boolean>(false);
  const [accountTriggerEl, setAccountTriggerEl] =
    useState<HTMLButtonElement | null>(null);
  const accountPopoverInstanceRef = useRef<Instance | null>(null);

  const displayName = useMemo(() => {
    if (!user) {
      return "";
    }
    const firstName = user.firstName?.trim();
    const lastName = user.lastName?.trim();
    if (firstName || lastName) {
      return [firstName, lastName].filter(Boolean).join(" ");
    }
    return user.email;
  }, [user]);

  const userInitials = useMemo(() => {
    if (!displayName) {
      return "U";
    }
    const segments = displayName
      .split(" ")
      .map((segment) => segment.trim())
      .filter(Boolean);
    if (segments.length === 0) {
      return "U";
    }
    const initials = segments
      .slice(0, 2)
      .map((segment) => segment.charAt(0).toUpperCase())
      .join("");
    return initials || "U";
  }, [displayName]);

  const avatarUrl = user?.profile?.avatarUrl ?? undefined;
  const userEmail = user?.email ?? "";

  const handleAccountPopoverCreate = useCallback((instance: Instance) => {
    accountPopoverInstanceRef.current = instance;
  }, []);

  const handleAccountMenuShow = useCallback(() => {
    setAccountPopoverOpen(true);
  }, []);

  const handleAccountMenuHide = useCallback(() => {
    setAccountPopoverOpen(false);
  }, []);

  const handleAccountPopoverDestroy = useCallback(() => {
    accountPopoverInstanceRef.current = null;
  }, []);

  const handleCloseAccountPopover = useCallback(() => {
    accountPopoverInstanceRef.current?.hide();
    setAccountPopoverOpen(false);
  }, []);

  const handleAccountTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      setAccountTriggerEl((prev) => (prev === node ? prev : node));
    },
    []
  );

  const handleSignOutClick = useCallback(() => {
    handleCloseAccountPopover();
    onLogout();
  }, [handleCloseAccountPopover, onLogout]);

  const accountPopoverContent = useMemo(
    () => (
      <div className="w-64 overflow-hidden rounded-lg border border-border/60 bg-card text-card-foreground shadow-soft focus-visible:outline-none">
        <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-muted text-base font-semibold uppercase text-foreground">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={`${displayName || "User"} avatar`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              userInitials
            )}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-sm font-semibold leading-tight text-foreground line-clamp-1">
              {displayName || userEmail}
            </span>
            {userEmail ? (
              <span className="text-xs text-muted-foreground line-clamp-1">
                {userEmail}
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-1 p-2">
          <Link
            to={ROUTE_PATHS.HOME}
            onClick={handleCloseAccountPopover}
            className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
          >
            <User className="size-4" aria-hidden /> <span>Manage account</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOutClick}
            className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
          >
            <LogOut className="size-4" aria-hidden /> <span>Sign out</span>
          </button>
        </div>
      </div>
    ),
    [
      avatarUrl,
      displayName,
      handleCloseAccountPopover,
      handleSignOutClick,
      userEmail,
      userInitials,
    ]
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          to={isAuthenticated ? ROUTE_PATHS.HOME : ROUTE_PATHS.OVERVIEW}
          className="flex items-center gap-3 text-sm font-semibold"
        >
          <img
            src={images.logo}
            alt="Kinexi logo"
            className="h-10 w-10 object-contain"
            loading="lazy"
          />
          <div className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-tight">
              Kinexi
            </span>
            <span className="text-xs text-muted-foreground">
              Where communities grow
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Open messages"
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <MessageSquare className="size-5" aria-hidden />
                  <span className="sr-only">Messages</span>
                </button>
                <button
                  type="button"
                  aria-label="Open notifications"
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Bell className="size-5" aria-hidden />
                  <span className="sr-only">Notifications</span>
                </button>
              </div>

              {accountTriggerEl && (
                <Suspense
                  fallback={
                    <div
                      className="flex h-9 w-9 items-center justify-center text-muted-foreground"
                      role="status"
                      aria-live="polite"
                    >
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      <span className="sr-only">Preparing menu...</span>
                    </div>
                  }
                >
                  <LazyPopover
                    onCreate={handleAccountPopoverCreate}
                    onShow={handleAccountMenuShow}
                    onHide={handleAccountMenuHide}
                    onClickOutside={handleAccountMenuHide}
                    onDestroy={handleAccountPopoverDestroy}
                    reference={accountTriggerEl}
                    content={accountPopoverContent}
                  />
                </Suspense>
              )}
              <button
                ref={handleAccountTriggerRef}
                type="button"
                className="flex items-center gap-2 rounded-full border border-transparent px-2 py-1.5 text-left transition-colors hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="sr-only">Open account menu</span>
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-muted text-xs font-semibold uppercase text-foreground">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={`${displayName || "User"} avatar`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    userInitials
                  )}
                </div>
                <div className="hidden min-w-0 flex-1 flex-col gap-1 md:flex">
                  <span className="text-sm font-semibold leading-tight text-foreground line-clamp-1">
                    {displayName || userEmail}
                  </span>
                  {userEmail ? (
                    <span className="text-xs text-muted-foreground leading-tight line-clamp-1">
                      {userEmail}
                    </span>
                  ) : null}
                </div>
                <ChevronDown
                  className={`hidden size-4 text-muted-foreground transition-transform md:block ${
                    isAccountPopoverOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          ) : (
            <>
              <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
                <Link
                  to={`${ROUTE_PATHS.OVERVIEW}#features`}
                  onClick={(event) => onSectionLinkClick(event, "features")}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Features
                </Link>
                <Link
                  to={`${ROUTE_PATHS.OVERVIEW}#community`}
                  onClick={(event) => onSectionLinkClick(event, "community")}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Community
                </Link>
              </nav>
              <div className="flex items-center gap-2 text-sm font-medium">
                <Link to={ROUTE_PATHS.LOGIN} className="btn btn-ghost">
                  Sign in
                </Link>
                <Link
                  to={ROUTE_PATHS.REGISTER}
                  className="btn btn-primary shadow-soft"
                >
                  Join Kinexi
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function DefaultLayout(props: Props) {
  const { children } = props;
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  const isAuthenticated = Boolean(user);
  const isOnOverview = location.pathname === ROUTE_PATHS.OVERVIEW;
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const scrollToSection = useCallback((sectionId: string) => {
    if (typeof window === "undefined" || !sectionId) {
      return;
    }

    window.requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, []);

  const mutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      dispatch(logout());
      navigate(ROUTE_PATHS.LOGIN);
    },
  });

  const handleNavigateToSection = useCallback(
    (sectionId: string) => {
      if (!sectionId) return;
      const hash = `#${sectionId}`;

      if (isOnOverview) {
        if (location.hash !== hash) {
          navigate({ pathname: ROUTE_PATHS.OVERVIEW, hash }, { replace: true });
          return;
        }
        scrollToSection(sectionId);
        return;
      }

      navigate({ pathname: ROUTE_PATHS.OVERVIEW, hash });
    },
    [isOnOverview, navigate, location.hash, scrollToSection]
  );

  const handleSectionLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      event.preventDefault();
      handleNavigateToSection(sectionId);
    },
    [handleNavigateToSection]
  );

  useEffect(() => {
    if (!isOnOverview || !location.hash) {
      return;
    }

    const sectionId = location.hash.replace("#", "");

    if (!sectionId || typeof window === "undefined") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      scrollToSection(sectionId);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isOnOverview, location.hash, scrollToSection]);

  const handleLogout = useCallback(async () => {
    const result = await showConfirmDialog({
      title: "Sign out",
      text: "Are you sure you want to sign out?",
      confirmButtonText: "Sign out",
      icon: "question",
    });
    if (result.isConfirmed) {
      mutation.mutate();
    }
  }, [dispatch, navigate]);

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
      <Header
        isAuthenticated={isAuthenticated}
        user={user}
        onSectionLinkClick={handleSectionLinkClick}
        onLogout={handleLogout}
      />
      <main className="relative">{children}</main>
      <footer className="border-t border-border/60 bg-background/80 py-10 text-sm text-muted-foreground">
        <div className="container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} Kinexi. Crafted for meaningful social connections.
          </p>
          {isAuthenticated ? (
            <div className="flex flex-wrap items-center gap-4">
              <Link to={ROUTE_PATHS.HOME} className="hover:text-foreground">
                Home
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md px-3 py-1 hover:bg-muted/60 hover:text-foreground"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-4">
              <Link to={ROUTE_PATHS.LOGIN} className="hover:text-foreground">
                Sign in
              </Link>
              <Link to={ROUTE_PATHS.REGISTER} className="hover:text-foreground">
                Create account
              </Link>
              <Link
                to={`${ROUTE_PATHS.OVERVIEW}#features`}
                onClick={(event) => handleSectionLinkClick(event, "features")}
                className="hover:text-foreground"
              >
                Features
              </Link>
              <Link
                to={`${ROUTE_PATHS.OVERVIEW}#community`}
                onClick={(event) => handleSectionLinkClick(event, "community")}
                className="hover:text-foreground"
              >
                Community
              </Link>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
export default DefaultLayout;
