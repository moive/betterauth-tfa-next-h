"use client";

import type { SubmitEvent } from "react";
import { authClient } from "@/lib/auth-client";

import { AuthDivider } from "../components/auth-divider";
import { AuthField } from "../components/auth-field";
import { SocialSignInButtons } from "../components/social-sign-in-buttons";

export function LoginForm() {
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { data, error } = await authClient.signIn.email(
      {
        email,
        password,
        // A URL to redirect to after the user verifies their email (optional)
        callbackURL: "/dashboard",
        /**
         * remember the user session after the browser is closed.
         * @default true
         */
        rememberMe: false,
      },
      {
        onRequest: () => {
          console.log("loading...");
        },
        onSuccess: () => {
          console.log("success");
        },
        onError: async (ctx) => {
          if (ctx.error.status === 403) {
            alert(
              "Email verification is required. Please check your email to verify it.",
            );
            await authClient.sendVerificationEmail({
              email,
              callbackURL: "/",
            });
          }

          console.log({ contextError: ctx.error });
          console.log("Credentials are not correct");
          return;
        },
      },
    );
  }

  return (
    <>
      <SocialSignInButtons />
      <AuthDivider />
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <AuthField
          id="email"
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
        />
        <button
          type="submit"
          className="mt-1 h-11 rounded-lg bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer"
        >
          Enter
        </button>
      </form>
    </>
  );
}
