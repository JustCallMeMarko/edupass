import { useEffect, useRef, useState } from "react";
import { useForm } from "@tanstack/react-form";
import { Check, ChevronLeft, Circle, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import * as z from "zod";
import logo from "../assets/Logo.svg";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";

const passwordRules = [
  { label: "10 characters", test: (value: string) => value.length >= 10 },
  { label: "One uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "One lowercase letter", test: (value: string) => /[a-z]/.test(value) },
  { label: "One number", test: (value: string) => /[0-9]/.test(value) },
  { label: "One special character", test: (value: string) => /[^\p{L}\p{N}\s]/u.test(value) },
];

const requiredName = z.string().trim().min(1, "Enter your name.");
const emailSchema = z.string().trim().pipe(z.email("Enter a valid email address."));
const passwordSchema = z
  .string()
  .refine(
    (value) => passwordRules.every((rule) => rule.test(value)),
    "Your password must meet all the requirements below.",
  );
const agreementSchema = z
  .boolean()
  .refine((value) => value, "Agree to the terms and privacy policy to continue.");

const steps = [
  "Sign up to join classes",
  "Create a password",
  "Tell us about yourself",
  "Terms and Privacy",
];

const legalLinkSearch = new URLSearchParams({ from: ROUTES.SIGNUP }).toString();

const primaryButton =
  "h-15 w-full cursor-pointer rounded-full bg-[#000] text-xl font-semibold text-white hover:bg-[#222]";

export default function SignUp() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const hasNavigated = useRef(false);
  const stepTitle = steps[step];
  const lastStep = steps.length - 1;

  useEffect(() => {
    if (hasNavigated.current) {
      heading.current?.focus();
    }
  }, [step]);

  function goToStep(nextStep: number) {
    hasNavigated.current = true;
    setShowPassword(false);
    setMessage("");
    setStep(nextStep);
  }

  const form = useForm({
    defaultValues: { email: "", password: "", firstName: "", lastName: "", agreed: false },
    onSubmit: () => {
      if (step < lastStep) {
        goToStep(step + 1);
      } else {
        void navigate(ROUTES.STUDENT, { replace: true });
      }
    },
  });

  return (
    <main className="grid min-h-svh grid-rows-[1fr_auto] justify-items-center gap-y-8 bg-white px-5 py-6 text-[#000]">
      <form
        className="flex w-full max-w-[405px] flex-col items-center self-center"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void form.handleSubmit();
        }}
      >
        <img src={logo} alt="EduPass" className="size-16 brightness-0" />
        {step === 0 ? (
          <h1
            ref={heading}
            tabIndex={-1}
            className="title mb-11 text-center text-[clamp(2.25rem,12vw,3.75rem)] leading-[1.2] text-balance font-extrabold focus:outline-none"
          >
            {stepTitle}
          </h1>
        ) : (
          <div className="mt-4 mb-8 w-full">
            <progress
              aria-label="Sign-up progress"
              value={step}
              max={lastStep}
              className="block h-2 w-full overflow-hidden rounded-full bg-black/10 [&::-moz-progress-bar]:bg-black [&::-webkit-progress-bar]:bg-black/10 [&::-webkit-progress-value]:bg-black"
            />
            <div className="mt-5 flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-11 rounded-full"
                aria-label="Go to previous step"
                onClick={() => {
                  form.reset(form.state.values, { keepDefaultValues: true });
                  goToStep(step - 1);
                }}
              >
                <ChevronLeft aria-hidden="true" className="size-6" />
              </Button>
              <div>
                <p className="text-sm text-black/65">
                  Step {step} of {lastStep}
                </p>
                <h1
                  ref={heading}
                  tabIndex={-1}
                  className="heading mt-1 text-2xl focus:outline-none lg:text-2xl"
                >
                  {stepTitle}
                </h1>
              </div>
            </div>
          </div>
        )}

        <FieldGroup>
          {step === 0 && (
            <form.Field name="email" validators={{ onSubmit: emailSchema }}>
              {(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>Email address</FieldLabel>
                  <Input
                    id={field.name}
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    required
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      field.handleChange(event.target.value);
                      setMessage("");
                    }}
                    aria-invalid={!field.state.meta.isValid}
                    aria-describedby={field.state.meta.isValid ? undefined : "email-error"}
                    className="h-12 px-3.5 text-base"
                  />
                  <FieldError id="email-error" errors={field.state.meta.errors} />
                </Field>
              )}
            </form.Field>
          )}

          {step === 1 && (
            <form.Field name="password" validators={{ onSubmit: passwordSchema }}>
              {(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => field.handleChange(event.target.value)}
                      aria-invalid={!field.state.meta.isValid}
                      aria-describedby={
                        field.state.meta.isValid
                          ? "password-rules"
                          : "password-rules password-error"
                      }
                      className="h-12 px-3.5 pr-13 text-base"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-1/2 right-1 size-10 -translate-y-1/2"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                    </Button>
                  </div>
                  <FieldError id="password-error" errors={field.state.meta.errors} />
                  <div id="password-rules" className="mt-2 text-black">
                    <p className="text-sm font-semibold">Your password must contain at least</p>
                    <ul className="mt-2 space-y-2 text-sm">
                      {passwordRules.map(({ label, test }) => {
                        const met = test(field.state.value);
                        const Icon = met ? Check : Circle;
                        return (
                          <li key={label} className="flex items-center gap-2">
                            <Icon aria-hidden="true" className="size-4" />
                            <span className="sr-only">{met ? "Met: " : "Not met: "}</span>
                            {label}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Field>
              )}
            </form.Field>
          )}

          {step === 2 &&
            (["firstName", "lastName"] as const).map((name) => (
              <form.Field key={name} name={name} validators={{ onSubmit: requiredName }}>
                {(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor={name}>
                      {name === "firstName" ? "First name" : "Last name"}
                    </FieldLabel>
                    <Input
                      id={name}
                      autoComplete={name === "firstName" ? "given-name" : "family-name"}
                      required
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => field.handleChange(event.target.value)}
                      aria-invalid={!field.state.meta.isValid}
                      aria-describedby={field.state.meta.isValid ? undefined : name + "-error"}
                      className="h-12 px-3.5 text-base"
                    />
                    <FieldError id={name + "-error"} errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
            ))}

          {step === lastStep && (
            <form.Field name="agreed" validators={{ onSubmit: agreementSchema }}>
              {(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <div className="flex items-start gap-3 rounded-xl border border-black/20 bg-black/5 p-4">
                    <Input
                      id={field.name}
                      type="checkbox"
                      required
                      checked={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        field.handleChange(event.target.checked);
                        setMessage("");
                      }}
                      aria-invalid={!field.state.meta.isValid}
                      aria-describedby={field.state.meta.isValid ? undefined : "agreement-error"}
                      className="mt-0.5 size-5 shrink-0 cursor-pointer accent-black"
                    />
                    <div>
                      <FieldLabel htmlFor={field.name}>
                        I agree to the terms and privacy policy.
                      </FieldLabel>
                      <p className="mt-2 text-sm">
                        Read the{" "}
                        <Link
                          to={{ pathname: ROUTES.TERMS, search: legalLinkSearch }}
                          target="_blank"
                          className="underline underline-offset-4"
                        >
                          Terms and Conditions
                        </Link>{" "}
                        and{" "}
                        <Link
                          to={{ pathname: ROUTES.PRIVACY, search: legalLinkSearch }}
                          target="_blank"
                          className="underline underline-offset-4"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                  <FieldError id="agreement-error" errors={field.state.meta.errors} />
                </Field>
              )}
            </form.Field>
          )}

          <form.Subscribe selector={(state) => state.values.agreed}>
            {(agreed) => (
              <Button
                type="submit"
                className={primaryButton}
                disabled={step === lastStep && !agreed}
              >
                {step === lastStep ? "Sign up" : "Next"}
              </Button>
            )}
          </form.Subscribe>

          {step === 0 && (
            <>
              <FieldSeparator className="my-0 h-7 text-lg [&>span]:text-[#000]">or</FieldSeparator>
              <GoogleAuthButton onClick={() => setMessage("Google sign-up is not available yet.")}>
                Sign up with Google
              </GoogleAuthButton>
            </>
          )}
          <FieldDescription role="status" className="text-center empty:sr-only">
            {message}
          </FieldDescription>
        </FieldGroup>
      </form>
      {step === 0 && (
        <footer className="w-full max-w-[405px] text-center text-sm">
          <p>Already have an account?</p>
          <Link
            to={ROUTES.LOGIN}
            className="mt-1 inline-flex min-h-10 w-28 items-center justify-center rounded-full font-semibold underline underline-offset-4 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Log in
          </Link>
        </footer>
      )}
    </main>
  );
}
