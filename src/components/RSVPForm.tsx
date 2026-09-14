"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { submitRSVP, type RSVPFormState } from "@/app/rsvp/actions";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

const initialState: RSVPFormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Sending…" : "Send RSVP"}
    </Button>
  );
}

export function RSVPForm() {
  const [state, formAction] = useActionState(submitRSVP, initialState);
  const [attending, setAttending] = useState<"yes" | "no" | "">("");

  if (state.status === "success") {
    return (
      <Reveal>
        <p className="font-serif text-2xl leading-relaxed text-charcoal sm:text-3xl">{state.message}</p>
      </Reveal>
    );
  }

  return (
    <form action={formAction} className="w-full max-w-lg space-y-6 text-left">
      <div>
        <label htmlFor="guestName" className="block text-xs uppercase tracking-[0.2em] text-sage-deep">
          Full Name
        </label>
        <input
          id="guestName"
          name="guestName"
          type="text"
          required
          className="mt-2 w-full border border-line bg-ivory px-4 py-3 text-charcoal focus:border-sage-deep focus:outline-none"
        />
        {state.fieldErrors?.guestName && (
          <p className="mt-1 text-sm text-red-700">{state.fieldErrors.guestName}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] text-sage-deep">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-2 w-full border border-line bg-ivory px-4 py-3 text-charcoal focus:border-sage-deep focus:outline-none"
        />
        {state.fieldErrors?.email && <p className="mt-1 text-sm text-red-700">{state.fieldErrors.email}</p>}
      </div>

      <div>
        <span className="block text-xs uppercase tracking-[0.2em] text-sage-deep">Will you be joining us?</span>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 text-charcoal">
            <input
              type="radio"
              name="attending"
              value="yes"
              required
              checked={attending === "yes"}
              onChange={() => setAttending("yes")}
            />
            Joyfully accepts
          </label>
          <label className="flex items-center gap-2 text-charcoal">
            <input
              type="radio"
              name="attending"
              value="no"
              checked={attending === "no"}
              onChange={() => setAttending("no")}
            />
            Regretfully declines
          </label>
        </div>
        {state.fieldErrors?.attending && (
          <p className="mt-1 text-sm text-red-700">{state.fieldErrors.attending}</p>
        )}
      </div>

      {attending === "yes" && (
        <div>
          <label htmlFor="guestCount" className="block text-xs uppercase tracking-[0.2em] text-sage-deep">
            Number of Guests (including yourself)
          </label>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min={1}
            max={10}
            defaultValue={1}
            className="mt-2 w-full border border-line bg-ivory px-4 py-3 text-charcoal focus:border-sage-deep focus:outline-none"
          />
          {state.fieldErrors?.guestCount && (
            <p className="mt-1 text-sm text-red-700">{state.fieldErrors.guestCount}</p>
          )}
        </div>
      )}

      <div>
        <label htmlFor="dietaryNotes" className="block text-xs uppercase tracking-[0.2em] text-sage-deep">
          Dietary Notes (optional)
        </label>
        <textarea
          id="dietaryNotes"
          name="dietaryNotes"
          rows={2}
          className="mt-2 w-full border border-line bg-ivory px-4 py-3 text-charcoal focus:border-sage-deep focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] text-sage-deep">
          Message for the Couple (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="mt-2 w-full border border-line bg-ivory px-4 py-3 text-charcoal focus:border-sage-deep focus:outline-none"
        />
      </div>

      {state.status === "error" && state.message && (
        <p className="text-sm text-red-700">{state.message}</p>
      )}

      <div className="flex justify-center pt-2">
        <SubmitButton />
      </div>
    </form>
  );
}
