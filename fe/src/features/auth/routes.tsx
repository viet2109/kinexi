import { ProtectedRoute } from "@/app/routes/guards";
import { ROUTE_PATHS } from "@/app/routes/paths";
import DefaultLayout from "@/layouts/DefaultLayout";
import type { RouteObject } from "react-router-dom";
import Login from "./pages/Login";
import OAuth2Redirect from "./pages/OAuth2Redirect";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";

const authRoutes: RouteObject[] = [
  {
    path: ROUTE_PATHS.LOGIN,
    element: (
      <ProtectedRoute onlyGuest>
        <DefaultLayout>
          <Login />
        </DefaultLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTE_PATHS.REGISTER,
    element: (
      <ProtectedRoute onlyGuest>
        <DefaultLayout>
          <Register />
        </DefaultLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTE_PATHS.VERIFY_EMAIL,
    element: (
      <ProtectedRoute onlyGuest>
        <DefaultLayout>
          <VerifyEmail />
        </DefaultLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTE_PATHS.OAUTH2_REDIRECT,
    element: (
      <ProtectedRoute onlyGuest>
        <DefaultLayout>
          <OAuth2Redirect />
        </DefaultLayout>
      </ProtectedRoute>
    ),
  },
];

export default authRoutes;
