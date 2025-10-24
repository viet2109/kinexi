import type { Theme } from "@/features/setting/slices/settingSlice";
import { getSystemTheme } from "@/utils/theme";
import { useCallback, useEffect, useLayoutEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSelector((state: RootState) => state.setting.theme);

  const applyTheme = useCallback((value: Theme) => {
    if (typeof window === "undefined") return;
    const root = window.document.body;
    root.classList.remove("light", "dark");
    const resolvedTheme = value === "system" ? getSystemTheme() : value;
    root.classList.add(resolvedTheme);
  }, []);

  useIsomorphicLayoutEffect(() => {
    applyTheme(theme);
  }, [applyTheme, theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (theme !== "system") return;
    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mediaQuery) return;

    const handleChange = () => {
      applyTheme("system");
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [applyTheme, theme]);

  return <>{children}</>;
}
