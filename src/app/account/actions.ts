"use server";

import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";

export type AuthState = { error?: string; message?: string };

export async function authenticate(
  _previous: AuthState,
  data: FormData,
): Promise<AuthState> {
  const auth = getAuth();
  if (!auth)
    return { error: "Account registration is unavailable in this preview." };
  const email = String(data.get("email") ?? "").trim();
  const password = String(data.get("password") ?? "");
  const name = String(data.get("name") ?? "").trim();
  const mode = data.get("mode");
  if (!email || !password || (mode === "signup" && !name))
    return { error: "Please complete all fields." };
  const result =
    mode === "signup"
      ? await auth.signUp.email({ email, password, name })
      : await auth.signIn.email({ email, password });
  if (result.error)
    return {
      error: result.error.message || "Unable to continue. Please try again.",
    };
  if (mode === "signup") {
    const session = await auth.getSession();
    if (!session.data?.user)
      return {
        message: "Check your email to verify your account, then sign in.",
      };
  }
  redirect(data.get("returnTo") === "/checkout" ? "/checkout" : "/account");
}

export async function signOut() {
  const auth = getAuth();
  if (auth) await auth.signOut();
  redirect("/account");
}
