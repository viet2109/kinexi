import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store";
import { ROUTE_PATHS } from "./paths";
import type { RoleDto } from "@/types";

interface GuardProps {
  children: ReactNode;
  onlyGuest?: boolean;
  roles?: string[];
}

export const ProtectedRoute = ({
  children,
  onlyGuest = false,
  roles,
}: GuardProps) => {
  const { user } = useSelector((state: RootState) => state.auth);
  const isAuthenticated = Boolean(user);

  if (onlyGuest && isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.HOME} replace />;
  }

  if (!isAuthenticated && !onlyGuest) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
  }

  if (roles && roles.length > 0) {
    const userRoleNames = new Set<string>(
      (user?.roles ?? []).map((r: RoleDto) => r.name)
    );
    const allowed = roles.some((r) => userRoleNames.has(r));
    if (!allowed) {
      return <Navigate to={ROUTE_PATHS.FORBIDDEN} replace />;
    }
  }

  return <>{children}</>;
};
