import type { ReactNode } from "react";
import QueryProvider from "./providers/QueryProvider";
import ReduxProvider from "./providers/ReduxProvider";
import RouterProvider from "./providers/RouterProvider";
import { ThemeProvider } from "./providers/ThemeProvider";

interface Props {
  children: ReactNode;
}

function MainProvider(props: Props) {
  const { children } = props;

  return (
    <ReduxProvider>
      <QueryProvider>
          <ThemeProvider>
            <RouterProvider>{children}</RouterProvider>
          </ThemeProvider>
      </QueryProvider>
    </ReduxProvider>
  );
}

export default MainProvider;
