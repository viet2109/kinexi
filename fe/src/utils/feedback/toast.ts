import type { CSSProperties } from "react";
import type { Id, ToastOptions } from "react-toastify";
import { toast } from "react-toastify";
import { getSystemTheme } from "../theme";

const baseOptions: ToastOptions = {
  position: "top-center",
  autoClose: 3500,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: false,
};

const baseClassName = "kinexi-toast";

const baseStyle: CSSProperties = {
  background: "var(--color-card)",
  color: "var(--color-card-foreground)",
  borderRadius: "var(--radius-lg)",
  overflow: "hidden",
};

const mergeClassNames = (
  ...classes: Array<string | undefined | null | false>
) => classes.filter(Boolean).join(" ");

const mergeToastClassName = (
  value?: ToastOptions["className"]
): ToastOptions["className"] => {
  if (typeof value === "function") {
    return (context) => mergeClassNames(baseClassName, value(context));
  }

  return mergeClassNames(baseClassName, value);
};

const buildOptions = (options?: ToastOptions): ToastOptions => {
  const { className, theme, style, ...restOptions } = options ?? {};

  return {
    ...baseOptions,
    ...restOptions,
    className: mergeToastClassName(className),
    style: {
      ...baseStyle,
      ...style,
    },
    theme: theme ?? getSystemTheme(),
  };
};

export const showSuccessToast = (message: string, options?: ToastOptions) => {
  toast.success(message, buildOptions(options));
};

export const showErrorToast = (message: string, options?: ToastOptions) => {
  toast.error(message, buildOptions(options));
};

export const showWarningToast = (message: string, options?: ToastOptions) => {
  toast.warn(message, buildOptions(options));
};

export const dismissToast = (id?: Id) => {
  toast.dismiss(id);
};
