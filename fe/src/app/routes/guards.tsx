import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store";
import { ROUTE_PATHS } from "./paths";

interface GuardProps {
  children: ReactNode;
  onlyGuest?: boolean;
  roles?: string[];
}

export const ProtectedRoute = ({ children, onlyGuest, roles }: GuardProps) => {
  const { user } = useSelector((state: RootState) => state.auth);
  const isAuthenticated = !!user;

  if (!onlyGuest && !isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
  }

  if (roles && roles.length > 0) {
    if (!user?.role || !roles.includes(user.role)) {
      return <Navigate to={ROUTE_PATHS.HOME} replace />;
    }
  }

  return <>{children}</>;
};
