"use server";

import { generateTripPlan, GenerateTripPlanInput } from "@/ai/flows/generate-trip-plan";
import { z } from "zod";

const tripPlanSchema = z.object({
  tripDescription: z.string().min(20, "Please provide a more detailed description of your desired trip."),
});

export type FormState = {
  message: string;
  tripPlan?: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function getTripPlan(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = tripPlanSchema.safeParse(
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
    const result = await generateTripPlan(validatedFields.data as GenerateTripPlanInput);
    
    if (result && result.tripPlan) {
      return { 
        message: "success", 
        tripPlan: result.tripPlan,
        fields: validatedFields.data,
      };
    } else {
      return { 
        message: "Failed to generate trip plan. The AI model did not return a valid plan.",
        fields: validatedFields.data,
      };
    }
  } catch (error) {
    console.error(error);
    return { 
      message: "An unexpected error occurred while generating the trip plan. Please try again later.",
      fields: validatedFields.data,
    };
  }
}
