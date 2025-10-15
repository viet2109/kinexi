import authRoutes from "@/features/auth/routes";
import DefaultLayout from "@/layouts/DefaultLayout";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import { ProtectedRoute } from "./guards";
import { ROUTE_PATHS } from "./paths";

export const routeConfig = [
  {
    path: ROUTE_PATHS.HOME,
    element: (
      <ProtectedRoute onlyGuest>
        <DefaultLayout>
          <Home />
        </DefaultLayout>
      </ProtectedRoute>
    ),
  },
  ...authRoutes,
  { path: ROUTE_PATHS.NOT_FOUND, element: <NotFound /> },
];
