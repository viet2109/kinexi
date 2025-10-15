import { Form, Formik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";

import AuthLayout from "@/features/auth/layouts/AuthLayout";
import { login as loginAction } from "@/features/auth/slices/authSlice";
import { loginSchema } from "@/features/auth/utils/validation";
import authService from "@/services/auth/auth.service";
import type { AppDispatch } from "@/app/store";
import { ROUTE_PATHS } from "@/app/routes/paths";
import AuthInput from "@/features/auth/components/AuthInput";

interface LoginValues {
  email: string;
  password: string;
}

function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const initialValues = useMemo<LoginValues>(() => ({
    email: "",
    password: "",
  }), []);

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (user) => {
      dispatch(loginAction(user));
      navigate(ROUTE_PATHS.HOME);
    },
  });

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
          New to Kinexi? {" "}
          <Link to={ROUTE_PATHS.REGISTER} className="font-medium text-primary hover:text-primary/80">
            Create an account
          </Link>
        </p>
      }
    >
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
        {({ errors, touched, isSubmitting, isValid, dirty, handleChange, handleBlur, values }) => (
          <Form className="space-y-8">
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
                helperSlot={
                  <button
                    type="button"
                    className="text-xs text-primary transition hover:text-primary/80"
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
              disabled={isSubmitting || mutation.isPending || !dirty || !isValid}
              className="btn btn-primary w-full gap-2 text-sm disabled:pointer-events-none disabled:opacity-60"
            >
              {mutation.isPending ? "Signing in..." : "Sign in"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
}

export default Login;
