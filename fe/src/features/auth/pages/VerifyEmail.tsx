import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2, MailCheck, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { ROUTE_PATHS } from "@/app/routes/paths";
import AuthLayout from "@/features/auth/layouts/AuthLayout";
import authService from "@/services/auth/auth.service";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const {
    mutate,
    status: mutationStatus,
    error,
    isPending,
    reset,
  } = useMutation({
    mutationFn: (payload: string) => authService.verifyEmail(payload),
  });

  useEffect(() => {
    if (!token) return;
    if (mutationStatus !== "idle") return;
    mutate(token);
  }, [token, mutate, mutationStatus]);

  const verificationStatus = useMemo(() => {
    if (!token) return "missing" as const;
    if (mutationStatus === "success") return "success" as const;
    if (mutationStatus === "error") return "error" as const;
    return "pending" as const;
  }, [mutationStatus, token]);

  const errorMessage = useMemo(() => {
    if (!token) {
      return "Verification link is missing. Please open the link from your email again.";
    }
    if (!error) {
      return "We couldn't verify this link. It may have expired or was already used.";
    }
    if (typeof error === "object" && error !== null && "response" in error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
        message: string;
      };
      return axiosError.response?.data?.message ?? axiosError.message;
    }
    if (error instanceof Error) {
      return error.message;
    }
    return "Something went wrong while verifying your email.";
  }, [error, token]);

  const layoutCopy = useMemo(() => {
    switch (verificationStatus) {
      case "success":
        return {
          highlight: "You're verified",
          title: "Email verification successful",
          description:
            "Thanks for confirming your email. Your Kinexi account is ready to go.",
        };
      case "error":
      case "missing":
        return {
          highlight: "Verification failed",
          title: "We couldn't verify your email",
          description:
            "The verification link appears to be invalid. Request a fresh link or contact support for assistance.",
        };
      default:
        return {
          highlight: "Completing your signup",
          title: "Verifying your email",
          description:
            "Hang tight while we confirm your email address and unlock your new community space.",
        };
    }
  }, [verificationStatus]);

  const statusConfig = useMemo(() => {
    if (verificationStatus === "success") {
      return {
        icon: CheckCircle2,
        iconStyle: "text-emerald-500",
        title: "Your email is verified",
        message:
          "You're all set! Sign in to start shaping the culture of your Kinexi community.",
      };
    }

    if (verificationStatus === "pending") {
      return {
        icon: Loader2,
        iconStyle: "text-primary animate-spin",
        title: "Verifying your email...",
        message: "This usually takes just a moment.",
      };
    }

    return {
      icon: ShieldAlert,
      iconStyle: "text-destructive",
      title: "Verification failed",
      message: errorMessage,
    };
  }, [errorMessage, verificationStatus]);

  const handleRetry = () => {
    if (!token) return;
    reset();
    mutate(token);
  };

  const StatusIcon = statusConfig.icon;
  const canRetry = verificationStatus === "error" && Boolean(token);
  const showLoginCta = verificationStatus === "success";
  const showRegisterCta = verificationStatus === "missing";

  return (
    <AuthLayout
      highlight={layoutCopy.highlight}
      title={layoutCopy.title}
      description={layoutCopy.description}
      aside={
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="space-y-5"
        >
          <motion.div
            className="rounded-2xl border border-border/60 bg-card/80 p-5 shadow-soft"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <MailCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Keep an eye on your inbox
                </p>
                <p className="text-xs text-muted-foreground">
                  Verification links expire quickly. Request a new one if this
                  link no longer works.
                </p>
              </div>
            </div>
          </motion.div>

          <p className="text-sm text-muted-foreground">
            Need another link? After signing in, head to your profile settings
            or contact support to trigger a fresh verification email.
          </p>
        </motion.div>
      }
      footer={
        <p className="text-xs text-muted-foreground">
          Used a wrong email?{" "}
          <Link
            to={ROUTE_PATHS.REGISTER}
            className="font-medium text-primary hover:text-primary/80"
          >
            Go back
          </Link>
        </p>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="space-y-8 text-center"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <StatusIcon className={`h-7 w-7 ${statusConfig.iconStyle}`} />
          </span>
        </motion.div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            {statusConfig.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {statusConfig.message}
          </p>
        </div>

        {(showLoginCta || canRetry || showRegisterCta) && (
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            {showLoginCta ? (
              <Link
                to={ROUTE_PATHS.LOGIN}
                className="btn btn-primary w-full sm:w-auto"
              >
                Continue to sign in
              </Link>
            ) : null}

            {canRetry ? (
              <button
                type="button"
                onClick={handleRetry}
                disabled={isPending}
                className="btn btn-primary w-full sm:w-auto disabled:pointer-events-none disabled:opacity-60"
              >
                {isPending ? "Retrying..." : "Try again"}
              </button>
            ) : null}

            {showRegisterCta ? (
              <Link
                to={ROUTE_PATHS.REGISTER}
                className="btn-ghost w-full sm:w-auto"
              >
                Back to sign up
              </Link>
            ) : null}
          </div>
        )}

        <div className="space-y-3 rounded-2xl border border-border/60 bg-muted/10 p-5 text-left text-xs">
          <p className="font-medium text-foreground">Need help?</p>
          <p className="text-muted-foreground">
            If you can't find the email, reach out to{" "}
            <a
              href="mailto:support@kinexi.app"
              className="text-primary hover:text-primary/80"
            >
              support@kinexi.app
            </a>{" "}
            and we'll get you onboard quickly.
          </p>
        </div>
      </motion.div>
    </AuthLayout>
  );
}

export default VerifyEmail;
