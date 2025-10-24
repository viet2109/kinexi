import authRoutes from "@/features/auth/routes";
import homeRoute from "@/features/home/routes";
import DefaultLayout from "@/layouts/DefaultLayout";
import Forbidden from "@/pages/Forbidden";
import NotFound from "@/pages/NotFound";
import Overview from "@/pages/Overview";
import type { RouteObject } from "react-router-dom";
import { ProtectedRoute } from "./guards";
import { ROUTE_PATHS } from "./paths";

export const routeConfig: RouteObject[] = [
  homeRoute,
  {
    path: ROUTE_PATHS.OVERVIEW,
    element: (
      <ProtectedRoute onlyGuest>
        <DefaultLayout>
          <Overview />
        </DefaultLayout>
      </ProtectedRoute>
    ),
  },
  ...authRoutes,
  { path: ROUTE_PATHS.FORBIDDEN, element: <Forbidden /> },
  { path: ROUTE_PATHS.NOT_FOUND, element: <NotFound /> },
];
