"use server";

import { z } from "zod";

import { writeClient } from "@/lib/sanity/writeClient";

const rsvpSchema = z.object({
  guestName: z.string().trim().min(1, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  attending: z.enum(["yes", "no"], { message: "Please let us know if you'll be attending." }),
  guestCount: z.coerce.number().int().min(1).max(10),
  dietaryNotes: z.string().trim().max(500).optional(),
  message: z.string().trim().max(1000).optional(),
});

export type RSVPFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof rsvpSchema>, string>>;
};

export async function submitRSVP(_prevState: RSVPFormState, formData: FormData): Promise<RSVPFormState> {
  const parsed = rsvpSchema.safeParse({
    guestName: formData.get("guestName"),
    email: formData.get("email"),
    attending: formData.get("attending"),
    guestCount: formData.get("guestCount"),
    dietaryNotes: formData.get("dietaryNotes") || undefined,
    message: formData.get("message") || undefined,
  });

  if (!parsed.success) {
    const fieldErrors: RSVPFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof rsvpSchema> | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the errors below.", fieldErrors };
  }

  const data = parsed.data;

  try {
    await writeClient.create({
      _type: "rsvpResponse",
      guestName: data.guestName,
      email: data.email,
      attending: data.attending === "yes",
      guestCount: data.attending === "yes" ? data.guestCount : 0,
      dietaryNotes: data.dietaryNotes,
      message: data.message,
      submittedAt: new Date().toISOString(),
    });
  } catch {
    return { status: "error", message: "Something went wrong submitting your RSVP. Please try again in a moment." };
  }

  return { status: "success", message: "Thank you — your RSVP has been received!" };
}
