import { ProtectedRoute } from "@/app/routes/guards";
import { ROUTE_PATHS } from "@/app/routes/paths";
import DefaultLayout from "@/layouts/DefaultLayout";
import type { RouteObject } from "react-router-dom";
import Home from "./pages/Home";

const homeRoute: RouteObject = {
  path: ROUTE_PATHS.HOME,
  element: (
    <ProtectedRoute>
      <DefaultLayout>
        <Home />
      </DefaultLayout>
    </ProtectedRoute>
  ),
};

export default homeRoute;
