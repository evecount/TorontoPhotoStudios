"use server";

import { generateCustomPackingList, GenerateCustomPackingListInput } from "@/ai/flows/generate-custom-packing-list";
import { z } from "zod";

const packingListSchema = z.object({
  tripType: z.enum(['single', 'couple', 'family']),
  destination: z.string().min(3, "Destination must be at least 3 characters long."),
  duration: z.coerce.number().int().positive("Duration must be a positive number of days."),
});

export type FormState = {
  message: string;
  packingList?: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function getPackingList(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = packingListSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    const { fieldErrors } = validatedFields.error.flatten();
    return {
      message: "Please fix the errors below.",
      fields: Object.fromEntries(formData.entries()) as Record<string, string>,
      issues: validatedFields.error.issues.map((issue) => issue.path.join('.') + ': ' + issue.message),
    };
  }

  try {
    const result = await generateCustomPackingList(validatedFields.data as GenerateCustomPackingListInput);
    
    if (result && result.packingList) {
      return { message: "success", packingList: result.packingList };
    } else {
      return { message: "Failed to generate packing list. The AI model did not return a valid list." };
    }
  } catch (error) {
    console.error(error);
    return { message: "An unexpected error occurred while generating the packing list. Please try again later." };
  }
}
