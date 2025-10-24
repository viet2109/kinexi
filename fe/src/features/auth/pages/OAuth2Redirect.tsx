import { ROUTE_PATHS } from "@/app/routes/paths";
import type { AppDispatch } from "@/app/store";
import authService from "@/services/auth/auth.service";
import { showErrorToast } from "@/utils/feedback/toast";
import { useMutation } from "@tanstack/react-query";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { login } from "../slices/authSlice";

function OAuth2Redirect() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const accessToken = searchParams.get("access_token");
  const error = searchParams.get("error");
  const hasTriggeredRef = useRef(false);

  const { mutate, isPending } = useMutation({
    mutationFn: authService.getCurrentUserOAuth2Redirect,
    onSuccess: (user) => {
      dispatch(login({ token: accessToken!, user }));
      navigate(ROUTE_PATHS.HOME, { replace: true });
    },
    onError: () => {
      showErrorToast("Authentication failed. Please try again.");
      navigate(ROUTE_PATHS.LOGIN, { replace: true });
    },
  });

  useEffect(() => {
    if (error) {
      showErrorToast("Authentication was cancelled or failed.");
      navigate(ROUTE_PATHS.LOGIN, { replace: true });
      return;
    }

    if (!accessToken) {
      showErrorToast("Invalid authentication response.");
      navigate(ROUTE_PATHS.LOGIN, { replace: true });
      return;
    }

    if (hasTriggeredRef.current) {
      return;
    }

    hasTriggeredRef.current = true;
    mutate(accessToken);
  }, [accessToken, error, mutate, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16 text-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex w-full max-w-sm flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/10">
          <motion.span
            className="block h-10 w-10 rounded-full border-4 border-white/40 border-t-white"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          />
        </div>

        <div className="space-y-2 text-center">
          <h1 className="text-xl font-semibold">Completing sign in</h1>
          <p className="text-sm text-white/70" aria-live="polite">
            {isPending
              ? "We are securing your session. You'll be redirected shortly."
              : "Redirecting you to your dashboard."}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default OAuth2Redirect;
