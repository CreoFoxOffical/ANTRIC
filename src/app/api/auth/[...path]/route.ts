import { getAuth } from "@/lib/auth";

type AuthInstance = NonNullable<ReturnType<typeof getAuth>>;
type Handler = ReturnType<AuthInstance["handler"]>["GET"];

const unavailable = async () =>
  Response.json(
    { error: "Authentication is not configured." },
    { status: 503 },
  );

export const GET: Handler = (...args) =>
  getAuth()
    ?.handler()
    .GET(...args) ?? unavailable();
export const POST: Handler = (...args) =>
  getAuth()
    ?.handler()
    .POST(...args) ?? unavailable();
export const PUT: Handler = (...args) =>
  getAuth()
    ?.handler()
    .PUT(...args) ?? unavailable();
export const PATCH: Handler = (...args) =>
  getAuth()
    ?.handler()
    .PATCH(...args) ?? unavailable();
export const DELETE: Handler = (...args) =>
  getAuth()
    ?.handler()
    .DELETE(...args) ?? unavailable();
