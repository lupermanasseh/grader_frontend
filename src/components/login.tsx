import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/70 bg-card shadow-2xl shadow-slate-900/10 lg:grid-cols-[1.05fr_1fr]">
      <div className="relative hidden min-h-155 overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -top-28 -right-24 size-80 rounded-full border border-white/15" />
        <div className="absolute top-16 -right-8 size-48 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-white/5" />

        <div className="relative flex items-center gap-3 text-lg font-semibold">
          <span className="grid size-10 place-items-center rounded-xl bg-white text-primary shadow-lg shadow-black/10">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path d="m7 12 3 3 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Gradeflow
        </div>

        <div className="relative max-w-sm">
          <p className="mb-5 text-sm font-semibold tracking-[0.18em] text-white/65 uppercase">Welcome back</p>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">Everything you need to keep learning moving forward.</h2>
          <p className="mt-5 leading-7 text-white/70">Sign in to review feedback, track progress, and stay on top of your coursework.</p>
        </div>

        <p className="relative text-sm text-white/55">A simpler way to learn and grow.</p>
      </div>

      <div className="flex min-h-155 items-center px-7 py-12 sm:px-14 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-9 lg:hidden">
            <span className="inline-flex items-center gap-2.5 text-lg font-semibold text-primary">
              <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">✓</span>
              Gradeflow
            </span>
          </div>

          <div>
            <p className="text-sm font-semibold text-primary">Welcome back</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Sign in to your account</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Enter your details below to continue to your dashboard.</p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2.5">
              <Label htmlFor="username">Username</Label>
              <Input id="username" name="username" autoComplete="username" placeholder="Enter your username" required />
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs font-semibold text-primary underline-offset-4 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" className="pr-12" required />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted-foreground transition-colors hover:text-foreground" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
                    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-muted-foreground">
              <input type="checkbox" name="remember" className="size-4 rounded border-border accent-primary" />
              Remember me for 30 days
            </label>

            <Button type="submit" size="lg" className="mt-1 w-full rounded-lg shadow-lg shadow-primary/20">Sign in</Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <a href="#" className="font-semibold text-primary underline-offset-4 hover:underline">Create an account</a>
          </p>
        </div>
      </div>
    </section>
  );
}
