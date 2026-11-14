import { Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { oauthStartUrl, useAuth, useOAuthProviders } from "../auth.jsx";
import {
  AuthLink,
  AuthShell,
  Field,
  FormError,
  OAuthButtons,
  PasswordInput,
  SubmitButton,
  TextInput,
  oauthErrorMessage,
} from "@/components/auth-shell";
import { ResendVerification } from "@/components/resend-verification";
import { loginFailure, loginSchema } from "@/lib/auth-forms";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const providers = useOAuthProviders();
  // set when Google or GitHub sign-in came back to this page with a problem
  const oauthError = oauthErrorMessage(params.get("oauth_error"), params.get("provider"));
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema), defaultValues: { identifier: "", password: "" } });

  // Signing in sets `user` before submit resolves, so this redirect is what
  // actually runs: send people back to the page that asked them to sign in
  const from = location.state?.from;
  const returnTo = from ? `${from.pathname}${from.search || ""}` : "/";
  if (user) return <Navigate to={returnTo} replace />;

  const submit = handleSubmit(async ({ identifier, password }) => {
    if (params.has("oauth_error")) setParams({}, { replace: true });
    try {
      await login(identifier, password);
      navigate(returnTo, { replace: true });
    } catch (e) {
      const { type = "server", message } = loginFailure(e);
      setError("root.server", { type, message });
    }
  });

  // A failed attempt's message goes once the user changes what they typed
  const clearFailure = errors.root ? { onChange: () => clearErrors("root") } : undefined;
  const typed = getValues("identifier").trim();

  return (
    <AuthShell
      title="Welcome back to CAMP"
      description="Sign in to pick up your team's projects, boards and deadlines."
      below={
        <>
          Don&apos;t have an account yet? <AuthLink to="/register">Create an account</AuthLink>
        </>
      }
    >
      <div className="space-y-6">
        <OAuthButtons
          providers={providers}
          onSelect={(provider) => window.location.assign(oauthStartUrl(provider, returnTo))}
        />
        <form onSubmit={submit} className="space-y-4" noValidate>
          <FormError message={errors.root?.server?.message || oauthError} />
          {errors.root?.server?.type === "unverified" && (
            <ResendVerification email={typed.includes("@") ? typed : ""} />
          )}
          <Field label="Email or username" error={errors.identifier?.message}>
            <TextInput {...register("identifier", clearFailure)} autoComplete="username" autoFocus />
          </Field>
          <Field
            label="Password"
            error={errors.password?.message}
            aside={<AuthLink to="/forgot-password" className="text-xs">Forgot password?</AuthLink>}
          >
            <PasswordInput {...register("password", clearFailure)} autoComplete="current-password" />
          </Field>
          <SubmitButton busy={isSubmitting} busyLabel="Signing in">
            Sign in to CAMP
          </SubmitButton>
        </form>
      </div>
    </AuthShell>
  );
}
