import { useEffect, useRef } from "react";
import {
  dismissToast,
  showSuccessToast,
  showWarningToast,
} from "@/utils/feedback/toast";

const OFFLINE_TOAST_ID = "network-status-offline";

export const useNetworkStatusListener = () => {
  const hasMounted = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const notifyOffline = () => {
      showWarningToast(
        "You are offline. Some features may be unavailable.",
        {
          toastId: OFFLINE_TOAST_ID,
          autoClose: false,
          closeOnClick: false,
        }
      );
    };

    const notifyOnline = () => {
      dismissToast(OFFLINE_TOAST_ID);

      if (!hasMounted.current) {
        hasMounted.current = true;
        return;
      }

      showSuccessToast("You are back online.");
    };

    const handleOnline = () => {
      notifyOnline();
    };

    const handleOffline = () => {
      hasMounted.current = true;
      notifyOffline();
    };

    if (!navigator.onLine) {
      handleOffline();
    } else {
      hasMounted.current = true;
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      dismissToast(OFFLINE_TOAST_ID);
    };
  }, []);
};
