import { ProtectedRoute } from "@/app/routes/guards";
import { ROUTE_PATHS } from "@/app/routes/paths";
import DefaultLayout from "@/layouts/DefaultLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";

const authRoutes = [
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
];

export default authRoutes;
