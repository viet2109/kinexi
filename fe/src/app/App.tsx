import MainProvider from "./MainProvider";
import AppRoutes from "./routes";

function App() {
  return (
    <MainProvider>
      <AppRoutes />
    </MainProvider>
  );
}

export default App;
