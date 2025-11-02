import { store } from "@/app/store";
import { kinexiSwal, showConfirmDialog } from "@/utils/feedback/swal";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../slices/authSlice";

export const useAuthSessionListener = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleSessionExpired = async () => {
      const logoutTimeoutMs = 30_000;
      const countdownSeconds = logoutTimeoutMs / 1000;
      const buildCountdownMessage = (seconds: number) =>
        `Session expired — signing you out in ${seconds}s. Click "Stay signed in" to keep working.`;
      const redirectToLogin = () => {
        store.dispatch(logout());
        navigate("/auth/login", {
          replace: true,
          state: { from: window.location.pathname },
        });
      };

      let timeoutId: number | undefined;
      let intervalId: number | undefined;

      const clearCountdown = () => {
        if (timeoutId) {
          window.clearTimeout(timeoutId);
          timeoutId = undefined;
        }

        if (intervalId) {
          window.clearInterval(intervalId);
          intervalId = undefined;
        }
      };

      const timeoutPromise = new Promise<"timeout">((resolve) => {
        timeoutId = window.setTimeout(
          () => resolve("timeout"),
          logoutTimeoutMs
        );
      });

      const dialogPromise = showConfirmDialog({
        icon: "warning",
        title: "Session Expired",
        text: buildCountdownMessage(countdownSeconds),
        confirmButtonText: "Go to Login",
        cancelButtonText: "Stay signed in",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
          let remainingSeconds = countdownSeconds;

          intervalId = window.setInterval(() => {
            remainingSeconds -= 1;

            if (!kinexiSwal.isVisible()) {
              if (intervalId) {
                window.clearInterval(intervalId);
                intervalId = undefined;
              }
              return;
            }

            if (remainingSeconds > 0) {
              kinexiSwal.update({
                text: buildCountdownMessage(remainingSeconds),
              });
              return;
            }

            kinexiSwal.update({ text: buildCountdownMessage(0) });

            if (intervalId) {
              window.clearInterval(intervalId);
              intervalId = undefined;
            }
          }, 1_000);
        },
      }).then((result) => {
        clearCountdown();

        return result.isConfirmed ? "confirmed" : "dismissed";
      });

      const outcome = await Promise.race([timeoutPromise, dialogPromise]);

      if (outcome === "timeout") {
        clearCountdown();
        kinexiSwal.close();
        redirectToLogin();
        return;
      }

      if (outcome === "confirmed") {
        redirectToLogin();
      }
    };

    window.addEventListener("auth:session-expired", handleSessionExpired);

    return () => {
      window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
  }, [navigate]);
};
