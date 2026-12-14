"use client";
import { useActionState } from "react";
import { email, password, greet } from "./actions";
function Example({
  title,
  action,
  children,
}: {
  title: string;
  action: (state: string, data: FormData) => Promise<string>;
  children: React.ReactNode;
}) {
  const [message, submit, pending] = useActionState(action, "");
  return (
    <form className="card" action={submit}>
      <h2>{title}</h2>
      <div className="row">
        {children}
        <button disabled={pending}>{pending ? "Submitting…" : "Submit"}</button>
      </div>
      <output>{message}</output>
    </form>
  );
}
export default function Forms() {
  return (
    <>
      <h1>Forms and Server Actions</h1>
      <Example title="Email" action={email}>
        <input
          aria-label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
      </Example>
      <Example title="Password check" action={password}>
        <input
          aria-label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least six characters"
        />
      </Example>
      <Example title="Personal greeting" action={greet}>
        <input
          name="firstName"
          aria-label="First name"
          placeholder="First name"
          required
        />
        <input
          name="lastName"
          aria-label="Last name"
          placeholder="Last name"
          required
        />
      </Example>
    </>
  );
}

