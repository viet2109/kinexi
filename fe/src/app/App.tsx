import { ToastContainer } from "react-toastify";
import MainProvider from "./MainProvider";
import { AuthSessionHandler } from "./providers/AuthSessionHandler";
import { NetworkStatusHandler } from "./providers/NetworkStatusHandler";
import AppRoutes from "./routes";

function App() {
  return (
    <MainProvider>
      <AuthSessionHandler />
      <NetworkStatusHandler />
      <AppRoutes />
      <ToastContainer />
    </MainProvider>
  );
}

export default App;
