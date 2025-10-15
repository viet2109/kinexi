import { Eye, EyeOff } from "lucide-react";
import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  useId,
  useState,
} from "react";

interface AuthInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
  touched?: boolean;
  helperSlot?: ReactNode;
  showVisibilityToggle?: boolean;
  containerClassName?: string;
  inputClassName?: string;
}

const baseInputClass =
  "w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm text-foreground shadow-soft outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40";

const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>((props, ref) => {
  const {
    label,
    name,
    error,
    touched,
    helperSlot,
    showVisibilityToggle = false,
    containerClassName,
    inputClassName,
    type = "text",
    ...inputProps
  } = props;

  const generatedId = useId();
  const inputId = name ?? generatedId;
  const [visible, setVisible] = useState(false);
  const showError = Boolean(touched && error);
  const resolvedType = showVisibilityToggle ? (visible ? "text" : "password") : type;
  const shouldRenderFooterRow = showError || Boolean(helperSlot);

  return (
    <div className={containerClassName ?? "space-y-2"}>
      <label htmlFor={inputId} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          name={name}
          ref={ref}
          type={resolvedType}
          className={`${baseInputClass} ${showVisibilityToggle ? "pr-12" : ""} ${inputClassName ?? ""}`.trim()}
          {...inputProps}
        />
        {showVisibilityToggle ? (
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        ) : null}
      </div>
      {shouldRenderFooterRow ? (
        <div
          className={`mt-1 flex items-center ${
            helperSlot ? "justify-between" : "justify-start"
          }`}
        >
          <span
            className={`text-xs leading-tight ${showError ? "text-destructive" : "text-transparent"}`}
            {...(showError
              ? { role: "alert", "aria-live": "polite" }
              : { "aria-hidden": true })}
          >
            {showError ? error : ""}
          </span>
          {helperSlot ? <div className="text-xs leading-tight">{helperSlot}</div> : null}
        </div>
      ) : null}
    </div>
  );
});

AuthInput.displayName = "AuthInput";

export default AuthInput;
