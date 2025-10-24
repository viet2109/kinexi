import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { env } from "@/app/config/env";
import { ROUTE_PATHS } from "@/app/routes/paths";
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthInput from "@/features/auth/components/AuthInput";
import SocialAuthButtons, {
  type SocialProvider,
} from "@/features/auth/components/SocialAuthButtons";
import AuthLayout from "@/features/auth/layouts/AuthLayout";
import { registerSchema } from "@/features/auth/utils/validation";
import authService from "@/services/auth/auth.service";
import { showSuccessToast } from "@/utils/feedback/toast";

interface RegisterValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type PasswordRule = {
  id: string;
  label: string;
  test: (value: string) => boolean;
};

const PASSWORD_RULES: PasswordRule[] = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (value) => value.length >= 8,
  },
  {
    id: "letter",
    label: "Includes a letter",
    test: (value) => /[A-Za-z]/.test(value),
  },
  {
    id: "number",
    label: "Includes a number",
    test: (value) => /\d/.test(value),
  },
  {
    id: "special",
    label: "Includes a special character (@$!%*#?&)",
    test: (value) => /[@$!%*#?&]/.test(value),
  },
];

function Register() {
  const navigate = useNavigate();
  const [activeSocialProvider, setActiveSocialProvider] =
    useState<SocialProvider | null>(null);
  const initialValues = useMemo<RegisterValues>(
    () => ({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    }),
    []
  );

  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: () => {
      showSuccessToast(
        "Welcome to Kinexi! Please verify your email to activate your account.",
        {
          onClose() {
            navigate(ROUTE_PATHS.LOGIN);
          },
        }
      );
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
              <p className="text-sm font-semibold text-foreground">
                Beta perks
              </p>
              <p className="text-xs text-muted-foreground">
                Early access to guided rituals, moderation copilots, and growth
                playbooks.
              </p>
            </div>
          </div>
          <p>
            Every host shapes the culture of Kinexi. Share your intention during
            onboarding and we will tailor the experience to your community
            vision.
          </p>
        </div>
      }
      footer={
        <p>
          Already have a Kinexi account?{" "}
          <Link
            to={ROUTE_PATHS.LOGIN}
            className="font-medium text-primary hover:text-primary/80"
          >
            Sign in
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

        <Formik<RegisterValues>
          initialValues={initialValues}
          validationSchema={registerSchema}
          onSubmit={async (values, helpers) => {
            const { confirmPassword: _, ...payload } = values;
            try {
              await mutation.mutateAsync({
                ...payload,
              });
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
            const passwordChecklist = PASSWORD_RULES.map((rule) => ({
              ...rule,
              met: rule.test(values.password ?? ""),
            }));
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
                  <div className="grid gap-4 sm:grid-cols-2">
                    <AuthInput
                      label="First name"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.firstName}
                      error={errors.firstName}
                      touched={touched.firstName}
                      placeholder="Your first name"
                      disabled={isFormBusy}
                    />

                    <AuthInput
                      label="Last name"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.lastName}
                      error={errors.lastName}
                      touched={touched.lastName}
                      placeholder="Your last name"
                      disabled={isFormBusy}
                    />
                  </div>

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
                      disabled={isFormBusy}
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
                      disabled={isFormBusy}
                    />
                  </div>

                  <motion.div
                    initial={{ opacity: 0.7, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-border/60 bg-muted/20 p-4"
                  >
                    <p className="mb-3 text-xs font-medium text-muted-foreground">
                      Password must include:
                    </p>
                    <motion.ul
                      className="space-y-2 text-xs"
                      initial={{ opacity: 0.8 }}
                      animate={{ opacity: 1 }}
                    >
                      {passwordChecklist.map((rule) => {
                        const Icon = rule.met ? CheckCircle2 : Circle;
                        const colorClass = rule.met
                          ? "text-emerald-500"
                          : "text-muted-foreground";

                        return (
                          <motion.li
                            key={rule.id}
                            className="flex items-center gap-2"
                            initial={false}
                            animate={{
                              opacity: rule.met ? 1 : 0.6,
                              x: rule.met ? 0 : -6,
                            }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                          >
                            <Icon className={`h-4 w-4 ${colorClass}`} />
                            <span className={colorClass}>{rule.label}</span>
                          </motion.li>
                        );
                      })}
                    </motion.ul>
                  </motion.div>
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
                  className="btn btn-primary w-full text-sm disabled:pointer-events-none disabled:opacity-60"
                >
                  {mutation.isPending
                    ? "Creating your space..."
                    : activeSocialProvider
                    ? "Redirecting..."
                    : "Create account"}
                </button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </AuthLayout>
  );
}

export default Register;
