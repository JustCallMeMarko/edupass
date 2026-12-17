import { useEffect, useRef, useState } from "react";
import { useForm } from "@tanstack/react-form";
import * as z from "zod";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ChevronLeft, Eye, EyeOff } from "lucide-react";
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
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import logo from "../assets/Logo.svg";

const codeLength = 6;
const emailSchema = z.string().trim().pipe(z.email("Enter a valid email address."));
const codeSchema = z.string().regex(/^\d{6}$/, "Enter the six-digit code.");
const passwordSchema = z.string().min(1, "Enter your password.");
const primaryButton =
  "h-15 w-full cursor-pointer rounded-full bg-[#000] text-xl font-semibold text-white hover:bg-[#222]";

function maskEmail(email: string) {
  const [local, host] = email.split("@");
  const suffixStart = host.lastIndexOf(".");
  const domain = suffixStart > 0 ? host.slice(0, suffixStart) : host;
  const suffix = suffixStart > 0 ? host.slice(suffixStart) : "";
  const mask = (part: string) =>
    part.length > 2 ? part.charAt(0) + "****" + part.slice(-1) : "**";
  return mask(local) + "@" + mask(domain) + suffix;
}

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"email" | "captcha" | "otp" | "password">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const stepHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    stepHeading.current?.focus();
  }, [step]);

  const form = useForm({
    defaultValues: { email: "", code: "", passwordEmail: "", password: "" },
    onSubmit: ({ value }) => {
      if (step === "email") {
        form.setFieldValue("email", value.email.trim());
        setMessage("");
        setStep("captcha");
      } else if (step === "otp" || step === "password") {
        void navigate(ROUTES.STUDENT, { replace: true });
      }
    },
  });

  function clearCode() {
    form.reset({ ...form.state.values, code: "" }, { keepDefaultValues: true });
    setMessage("");
  }

  function openPasswordLogin() {
    form.reset(
      { ...form.state.values, passwordEmail: form.state.values.email, password: "" },
      { keepDefaultValues: true },
    );
    setShowPassword(false);
    setMessage("");
    setStep("password");
  }

  function returnToCode() {
    form.reset(
      { ...form.state.values, passwordEmail: "", password: "" },
      { keepDefaultValues: true },
    );
    setShowPassword(false);
    setMessage("");
    setStep("otp");
  }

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
        {(step === "email" || step === "captcha") && (
          <>
            <img src={logo} alt="EduPass" className="size-16 brightness-0" />
            <h1 className="title mb-11 text-center text-[clamp(1rem,8.5vw,3.75rem)] leading-[1.2] font-extrabold whitespace-nowrap">
              Welcome Back
            </h1>
          </>
        )}

        <FieldGroup>
          {step === "email" && (
            <>
              <form.Field name="email" validators={{ onSubmit: emailSchema }}>
                {(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor="login-email">Email address</FieldLabel>
                    <Input
                      id="login-email"
                      name="email"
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
                      aria-describedby={field.state.meta.isValid ? undefined : "login-email-error"}
                      className="h-12 px-3.5 text-base"
                    />
                    <FieldError id="login-email-error" errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
              <Button type="submit" className={primaryButton}>
                Next
              </Button>
              <FieldSeparator className="my-0 h-7 text-lg [&>span]:text-[#000]">or</FieldSeparator>
              <GoogleAuthButton onClick={() => setMessage("Google login is not available yet.")}>
                Continue with Google
              </GoogleAuthButton>
              <FieldDescription role="status" className="text-center empty:sr-only">
                {message}
              </FieldDescription>
            </>
          )}

          {step === "captcha" && (
            <>
              <h2
                ref={stepHeading}
                tabIndex={-1}
                className="heading text-2xl focus:outline-none lg:text-2xl"
              >
                Verify you're human
              </h2>
              <Button type="button" className={primaryButton} onClick={() => setStep("otp")}>
                Continue past CAPTCHA
              </Button>
              <FieldDescription className="text-center">CAPTCHA placeholder</FieldDescription>
            </>
          )}

          {step === "password" && (
            <>
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Go back to code login"
                  className="-ml-2 size-11 rounded-full"
                  onClick={returnToCode}
                >
                  <ChevronLeft aria-hidden="true" className="size-6" />
                </Button>
                <h1
                  ref={stepHeading}
                  tabIndex={-1}
                  className="heading mt-4 text-2xl focus:outline-none sm:text-3xl"
                >
                  Log in with a password
                </h1>
              </div>
              <form.Field name="passwordEmail" validators={{ onSubmit: emailSchema }}>
                {(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor="password-email">Email</FieldLabel>
                    <Input
                      id="password-email"
                      name="email"
                      type="email"
                      autoComplete="username"
                      required
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        field.handleChange(event.target.value);
                        setMessage("");
                      }}
                      aria-invalid={!field.state.meta.isValid}
                      aria-describedby={
                        field.state.meta.isValid ? undefined : "password-email-error"
                      }
                      className="h-15 px-3.5 text-base"
                    />
                    <FieldError id="password-email-error" errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
              <form.Field name="password" validators={{ onSubmit: passwordSchema }}>
                {(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor="login-password">Password</FieldLabel>
                    <div className="relative">
                      <Input
                        id="login-password"
                        name={field.name}
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) => {
                          field.handleChange(event.target.value);
                          setMessage("");
                        }}
                        aria-invalid={!field.state.meta.isValid}
                        aria-describedby={
                          field.state.meta.isValid ? undefined : "login-password-error"
                        }
                        className="h-15 px-3.5 pr-13 text-base"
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
                    <FieldError id="login-password-error" errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
              <Button type="submit" className={primaryButton}>
                Log in
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="mt-4 h-11 self-center rounded-full text-base font-semibold"
                onClick={returnToCode}
              >
                Log in without password
              </Button>
              <FieldDescription role="status" className="text-center empty:sr-only">
                {message}
              </FieldDescription>
            </>
          )}

          {step === "otp" && (
            <div className="flex w-full flex-col items-center">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Go back to CAPTCHA"
                className="-ml-2 size-11 self-start rounded-full"
                onClick={() => {
                  clearCode();
                  setStep("captcha");
                }}
              >
                <ChevronLeft aria-hidden="true" className="size-6" />
              </Button>
              <h1
                ref={stepHeading}
                tabIndex={-1}
                className="heading mt-4 w-full text-2xl wrap-anywhere focus:outline-none sm:text-3xl"
              >
                Enter the code for {maskEmail(form.state.values.email)}
              </h1>
              <form.Field name="code" validators={{ onSubmit: codeSchema }}>
                {(field) => (
                  <Field className="mt-7" data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor="login-code" className="sr-only">
                      Six-digit code
                    </FieldLabel>
                    <InputOTP
                      id="login-code"
                      maxLength={codeLength}
                      pattern={REGEXP_ONLY_DIGITS}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      aria-invalid={!field.state.meta.isValid}
                      aria-describedby={field.state.meta.isValid ? undefined : "login-code-error"}
                      autoComplete="one-time-code"
                      onChange={(value) => {
                        field.handleChange(value);
                        setMessage("");
                      }}
                    >
                      <InputOTPGroup className="w-full gap-2.5 sm:gap-3.5">
                        {Array.from({ length: codeLength }, (_, index) => (
                          <InputOTPSlot
                            key={index}
                            index={index}
                            className="h-14 min-w-0 flex-1 rounded-sm border border-black/45 text-xl data-[active=true]:border-black data-[active=true]:ring-2 data-[active=true]:ring-black sm:h-16"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                    <FieldError id="login-code-error" errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
              <Button
                type="button"
                variant="outline"
                className="mt-6 h-10 rounded-full border-black/60 px-5 font-semibold"
                onClick={() => setMessage("Code delivery is not available yet.")}
              >
                Resend code
              </Button>
              <Button type="submit" className={primaryButton + " mt-12"}>
                Next
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="mt-9 h-11 rounded-full text-base font-semibold"
                onClick={openPasswordLogin}
              >
                Log in with a password
              </Button>
              <FieldDescription role="status" className="mt-2 text-center empty:sr-only">
                {message}
              </FieldDescription>
            </div>
          )}

          {step === "captcha" && (
            <Button
              type="button"
              variant="outline"
              className="h-15 w-full cursor-pointer rounded-full border-[#000] bg-white text-base font-semibold hover:bg-black/5"
              onClick={() => {
                clearCode();
                setStep("email");
              }}
            >
              Change email
            </Button>
          )}
        </FieldGroup>
      </form>
      <footer className="w-full max-w-[405px] text-center text-sm">
        {step === "email" ? (
          <>
            <p>Don't have an account?</p>
            <Link
              to={ROUTES.SIGNUP}
              className="mt-1 inline-flex min-h-10 w-28 items-center justify-center rounded-full font-semibold underline underline-offset-4 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Sign up
            </Link>
          </>
        ) : (
          <p className="leading-relaxed text-black/65">
            Cloudflare Turnstile protection is currently inactive. See Cloudflare’s{" "}
            <a
              href="https://www.cloudflare.com/turnstile-privacy-policy/"
              className="underline underline-offset-4"
            >
              Turnstile Privacy Addendum
            </a>{" "}
            and{" "}
            <a
              href="https://www.cloudflare.com/website-terms/"
              className="underline underline-offset-4"
            >
              Terms of Use
            </a>
            .
          </p>
        )}
      </footer>
    </main>
  );
}
