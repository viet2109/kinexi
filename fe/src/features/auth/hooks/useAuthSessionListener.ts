import { showConfirmDialog } from "@/utils/feedback/swal";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useAuthSessionListener = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleSessionExpired = async () => {
      const result = await showConfirmDialog({
        icon: "warning",
        title: "Session Expired",
        text: "Your session has expired. Please login again.",
        confirmButtonText: "Go to Login",
        allowOutsideClick: false,
      });

      if (result.isConfirmed) {
        navigate("/auth/login", {
          replace: true,
          state: { from: window.location.pathname },
        });
      }
    };

    window.addEventListener("auth:session-expired", handleSessionExpired);

    return () => {
      window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
  }, [navigate]);
};
