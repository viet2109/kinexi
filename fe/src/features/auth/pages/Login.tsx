import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { env } from "@/app/config/env";
import { ROUTE_PATHS } from "@/app/routes/paths";
import type { AppDispatch } from "@/app/store";
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthInput from "@/features/auth/components/AuthInput";
import SocialAuthButtons, {
  type SocialProvider,
} from "@/features/auth/components/SocialAuthButtons";
import AuthLayout from "@/features/auth/layouts/AuthLayout";
import { login as loginAction } from "@/features/auth/slices/authSlice";
import { loginSchema } from "@/features/auth/utils/validation";
import authService from "@/services/auth/auth.service";
import { showSuccessToast } from "@/utils/feedback/toast";

interface LoginValues {
  email: string;
  password: string;
}

function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [activeSocialProvider, setActiveSocialProvider] =
    useState<SocialProvider | null>(null);
  const initialValues = useMemo<LoginValues>(
    () => ({
      email: "",
      password: "",
    }),
    []
  );

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (user) => {
      dispatch(loginAction(user));
      navigate(ROUTE_PATHS.HOME);
    },
  });

  const handleSocialSelect = (provider: SocialProvider) => {
    setActiveSocialProvider(provider);
    window.location.href = `${env.apiUrl}/oauth2/authorize/${provider}?redirect_uri=${window.location.origin}/oauth2/redirect`;
  };

  const getErrorMessage = () => {
    if (!mutation.error) return null;
    if (
      typeof mutation.error === "object" &&
      mutation.error !== null &&
      "response" in mutation.error
    ) {
      const axiosError = mutation.error as {
        response?: { data?: { message?: string } };
        message: string;
      };
      return axiosError.response?.data?.message ?? axiosError.message;
    }
    return "Unable to sign in right now. Please try again in a moment.";
  };

  return (
    <AuthLayout
      highlight="Sign in"
      title="Welcome back to Kinexi"
      description="Reconnect with your communities, pick up the latest rituals, and continue growing meaningful relationships."
      footer={
        <p>
          New to Kinexi?{" "}
          <Link
            to={ROUTE_PATHS.REGISTER}
            className="font-medium text-primary hover:text-primary/80"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <div className="space-y-6">
        <SocialAuthButtons
          disabled={mutation.isPending}
          loadingProvider={activeSocialProvider}
          onSelect={handleSocialSelect}
        />
        <AuthDivider label="Or continue with email" />

        <Formik<LoginValues>
          initialValues={initialValues}
          validationSchema={loginSchema}
          onSubmit={async (values, helpers) => {
            try {
              await mutation.mutateAsync(values);
            } finally {
              helpers.setSubmitting(false);
            }
          }}
        >
          {({
            errors,
            touched,
            isSubmitting,
            isValid,
            dirty,
            handleChange,
            handleBlur,
            values,
          }) => {
            const isFormBusy =
              isSubmitting ||
              mutation.isPending ||
              Boolean(activeSocialProvider);

            return (
              <Form
                className={`space-y-8 transition-opacity duration-200 ${
                  isFormBusy ? "cursor-progress opacity-60" : ""
                }`.trim()}
                aria-busy={isFormBusy}
              >
                <div className="space-y-5">
                  <AuthInput
                    label="Email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.email}
                    error={errors.email}
                    touched={touched.email}
                    placeholder="you@example.com"
                    disabled={isFormBusy}
                  />

                  <AuthInput
                    label="Password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.password}
                    error={errors.password}
                    touched={touched.password}
                    placeholder="Enter your password"
                    showVisibilityToggle
                    disabled={isFormBusy}
                    helperSlot={
                      <button
                        type="button"
                        disabled={isFormBusy}
                        className="text-xs text-primary transition hover:text-primary/80 disabled:cursor-not-allowed disabled:text-muted-foreground"
                        onClick={() => navigate(ROUTE_PATHS.LOGIN)}
                      >
                        Forgot password?
                      </button>
                    }
                  />
                </div>

                {mutation.isError ? (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                  >
                    {getErrorMessage()}
                  </motion.div>
                ) : null}

                <button
                  type="submit"
                  disabled={!dirty || !isValid || isFormBusy}
                  className="btn btn-primary w-full gap-2 text-sm disabled:pointer-events-none disabled:opacity-60"
                >
                  {mutation.isPending
                    ? "Signing in..."
                    : activeSocialProvider
                    ? "Redirecting..."
                    : "Sign in"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </AuthLayout>
  );
}

export default Login;
