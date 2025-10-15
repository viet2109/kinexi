import { useRoutes } from "react-router-dom";
import { routeConfig } from "./config";

function AppRoutes() {
  const routes = useRoutes(routeConfig);

  return routes;
}

export default AppRoutes;
