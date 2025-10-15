import { Form, Formik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useMemo } from "react";

import AuthLayout from "@/features/auth/layouts/AuthLayout";
import { login as loginAction } from "@/features/auth/slices/authSlice";
import { registerSchema } from "@/features/auth/utils/validation";
import authService from "@/services/auth/auth.service";
import type { AppDispatch } from "@/app/store";
import { ROUTE_PATHS } from "@/app/routes/paths";
import AuthInput from "@/features/auth/components/AuthInput";

interface RegisterValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function Register() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const initialValues = useMemo<RegisterValues>(
    () => ({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    }),
    []
  );

  const mutation = useMutation({
    mutationFn: authService.register,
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
    return "Unable to create an account right now. Please try again soon.";
  };

  return (
    <AuthLayout
      highlight="Join the beta"
      title="Design communities with care"
      description="Set the tone for inclusive, meaningful spaces. Invite members, craft rituals, and guide conversations from day one."
      aside={
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/80 px-5 py-4 shadow-soft">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Beta perks</p>
              <p className="text-xs text-muted-foreground">Early access to guided rituals, moderation copilots, and growth playbooks.</p>
            </div>
          </div>
          <p>
            Every host shapes the culture of Kinexi. Share your intention during onboarding and we will tailor the experience to your community vision.
          </p>
        </div>
      }
      footer={
        <p>
          Already have a Kinexi account? {" "}
          <Link to={ROUTE_PATHS.LOGIN} className="font-medium text-primary hover:text-primary/80">
            Sign in
          </Link>
        </p>
      }
    >
      <Formik<RegisterValues>
        initialValues={initialValues}
        validationSchema={registerSchema}
        onSubmit={async (values, helpers) => {
          const { confirmPassword, ...payload } = values;
          try {
            await mutation.mutateAsync(payload);
          } finally {
            helpers.setSubmitting(false);
          }
        }}
      >
        {({ errors, touched, isSubmitting, isValid, dirty, handleChange, handleBlur, values }) => (
          <Form className="space-y-8">
            <div className="space-y-5">
              <AuthInput
                label="Full name"
                name="fullName"
                type="text"
                autoComplete="name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.fullName}
                error={errors.fullName}
                touched={touched.fullName}
                placeholder="Your full name"
              />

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

              <div className="grid gap-4 sm:grid-cols-2">
                <AuthInput
                  label="Password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                  error={errors.password}
                  touched={touched.password}
                  placeholder="Create a strong password"
                  showVisibilityToggle
                />

                <AuthInput
                  label="Confirm password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.confirmPassword}
                  error={errors.confirmPassword}
                  touched={touched.confirmPassword}
                  placeholder="Repeat your password"
                  showVisibilityToggle
                />
              </div>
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
              className="btn btn-primary w-full text-sm disabled:pointer-events-none disabled:opacity-60"
            >
              {mutation.isPending ? "Creating your space..." : "Create account"}
            </button>
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
}

export default Register;
