import { useState } from "react";
import { MailCheck } from "lucide-react";
import { useController, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ResendVerification } from "@/components/resend-verification";
import { UsernameField } from "@/components/username-field";
import { apiErrorMessage, apiFieldErrors, registerSchema } from "@/lib/auth-forms";
import { useUsernameAvailability } from "@/lib/use-username-availability";
import { api } from "../api";
import { oauthStartUrl, useOAuthProviders } from "../auth.jsx";
import {
  AuthLink,
  AuthShell,
  Field,
  FormError,
  OAuthButtons,
  PasswordInput,
  SubmitButton,
  TextInput,
} from "@/components/auth-shell";

// Fields the API can report errors for; anything else becomes a form-level error
const API_FIELDS = ["fullName", "userName", "email", "password"];
const TAKEN = "That username is taken. Pick another one.";

export default function Register() {
  const [sentTo, setSentTo] = useState("");
  const providers = useOAuthProviders();
  const {
    register,
    control,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", userName: "", email: "", password: "", confirmPassword: "" },
  });
  // The form owns the username; the availability check only reads it
  const { field: userNameField } = useController({ name: "userName", control });
  const username = useUsernameAvailability(userNameField.value);
  const knownTaken = username.status === "taken";

  const pickUserName = (name) => {
    userNameField.onChange(name);
    username.checkNow(name);
    setFocus("userName");
  };

  const submit = handleSubmit(async ({ confirmPassword: _confirm, ...account }) => {
    // The API has the final word, but never send a name already known to be taken
    if (knownTaken && username.value === account.userName) {
      setError("userName", { type: "taken", message: TAKEN }, { shouldFocus: true });
      return;
    }
    try {
      await api.post("/auth/register", account);
      setSentTo(account.email);
    } catch (e) {
      const fields = Object.entries(apiFieldErrors(e)).filter(([name]) => API_FIELDS.includes(name));
      if (fields.length === 0) {
        setError("root.server", { type: "server", message: apiErrorMessage(e, "We couldn't create your account. Please try again.") });
        return;
      }
      fields.forEach(([name, message], i) => setError(name, { type: "server", message }, { shouldFocus: i === 0 }));
      // Taken while the form was being filled in: check again to offer suggestions
      if (fields.some(([name]) => name === "userName")) username.recheck();
    }
  });

  if (sentTo) {
    return (
      <AuthShell
        title="Check your inbox"
        below={<AuthLink to="/login">Back to sign in</AuthLink>}
      >
        <div className="space-y-3">
          <MailCheck className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">
            We sent a verification link to <span className="font-medium text-foreground">{sentTo}</span>. Open it,
            then sign in. It works for one hour.
          </p>
          <p className="pt-2 text-xs text-muted-foreground">Didn&apos;t get it? Check spam, or</p>
          <ResendVerification email={sentTo} />
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Build your team on CAMP"
      description="Plan, assign and ship work together, with boards, deadlines and reminders in one place."
      below={
        <>
          Already have an account? <AuthLink to="/login">Sign in</AuthLink>
        </>
      }
    >
      <div className="space-y-6">
        <OAuthButtons providers={providers} onSelect={(provider) => window.location.assign(oauthStartUrl(provider))} />
        <form onSubmit={submit} className="space-y-4" noValidate>
          <FormError message={errors.root?.server?.message} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" error={errors.fullName?.message}>
              <TextInput {...register("fullName")} autoComplete="name" autoFocus />
            </Field>
            <UsernameField
              name={userNameField.name}
              value={userNameField.value}
              onChange={userNameField.onChange}
              onBlur={userNameField.onBlur}
              inputRef={userNameField.ref}
              error={errors.userName?.message}
              availability={username}
              onPick={pickUserName}
            />
          </div>
          <Field label="Email" error={errors.email?.message}>
            <TextInput type="email" {...register("email")} autoComplete="email" />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Password" hint="At least 6 characters" error={errors.password?.message}>
              <PasswordInput {...register("password")} autoComplete="new-password" />
            </Field>
            <Field label="Confirm password" error={errors.confirmPassword?.message}>
              <PasswordInput {...register("confirmPassword")} autoComplete="new-password" />
            </Field>
          </div>
          <SubmitButton busy={isSubmitting} disabled={knownTaken} busyLabel="Creating account">
            Create account
          </SubmitButton>
        </form>
      </div>
    </AuthShell>
  );
}
