import type { ReactNode } from "react";
import QueryProvider from "./providers/QueryProvider";
import ReduxProvider from "./providers/ReduxProvider";
import RouterProvider from "./providers/RouterProvider";

interface Props {
  children: ReactNode;
}

function MainProvider(props: Props) {
  const { children } = props;

  return (
    <ReduxProvider>
      <QueryProvider>
        <RouterProvider>{children}</RouterProvider>
      </QueryProvider>
    </ReduxProvider>
  );
}

export default MainProvider;
