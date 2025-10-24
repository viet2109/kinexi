import { useRoutes } from "react-router-dom";
import { routeConfig } from "./config";
import ScrollToTop from "./ScrollToTop";

function AppRoutes() {
  const routes = useRoutes(routeConfig);

  return (
    <>
      <ScrollToTop />
      {routes}
    </>
  );
}

export default AppRoutes;
