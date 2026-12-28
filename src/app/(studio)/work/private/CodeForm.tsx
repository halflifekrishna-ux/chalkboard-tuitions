"use client";

import { useFormState, useFormStatus } from "react-dom";
import { unlock, type UnlockState } from "./actions";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-chalk-yellow px-7 text-base font-semibold text-board transition-opacity hover:opacity-90 disabled:opacity-60"
    >
      {pending ? "Checking" : "Open the courses"}
    </button>
  );
}

export function CodeForm() {
  const [state, action] = useFormState<UnlockState, FormData>(unlock, {});
  return (
    <form action={action} className="mt-10 flex max-w-xl flex-col gap-4 sm:flex-row sm:items-end">
      <label className="flex flex-1 flex-col gap-2 text-sm font-semibold text-chalk/80">
        Access code
        <input
          name="code"
          required
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          inputMode="text"
          placeholder="XXXX-XXXX-XXXX"
          aria-describedby={state.error ? "code-error" : undefined}
          className="min-h-12 rounded-xl border border-chalk/25 bg-white/5 px-4 font-mono text-lg tracking-widest text-chalk placeholder:text-chalk/30 focus:border-chalk-yellow focus:outline-none focus:ring-2 focus:ring-chalk-yellow/40"
        />
      </label>
      <Submit />
      {state.error && (
        <p id="code-error" role="alert" className="basis-full text-sm text-chalk-yellow">
          {state.error}
        </p>
      )}
    </form>
  );
}
