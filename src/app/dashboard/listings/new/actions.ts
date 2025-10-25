"use server";

import { z } from "zod";
import { useUser } from "@/firebase/auth/use-user";

const listingSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  propertyType: z.enum(['Room', 'RV', 'B&B', 'Campsite']),
  address: z.string().min(5),
  city: z.string().min(2),
  province: z.string().min(2),
  country: z.string().min(2),
  pricePerNight: z.coerce.number().positive(),
  amenities: z.string().min(3),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function createListing(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const validatedFields = listingSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: "Please fix the errors below.",
      fields: Object.fromEntries(formData.entries()) as Record<string, string>,
      issues: validatedFields.error.issues.map((issue) => issue.message),
    };
  }
  
  const { title } = validatedFields.data;
  
  // TODO: Save the listing to Firestore.
  console.log("New listing submitted:", validatedFields.data);


  return { message: "success" };
}
