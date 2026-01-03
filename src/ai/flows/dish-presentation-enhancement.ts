'use server';

/**
 * @fileOverview Enhances dish presentations using AI to entice customers.
 *
 * - enhanceDishPresentation - A function to generate enhanced food presentation suggestions.
 * - DishPresentationInput - The input type for the enhanceDishPresentation function.
 * - DishPresentationOutput - The return type for the enhanceDishPresentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DishPresentationInputSchema = z.object({
  dishName: z.string().describe('The name of the dish.'),
  dishDescription: z.string().describe('The description of the dish.'),
  currentPresentation: z
    .string()
    .describe('The current presentation style of the dish.'),
});
export type DishPresentationInput = z.infer<typeof DishPresentationInputSchema>;

const DishPresentationOutputSchema = z.object({
  enhancedPresentation: z
    .string()
    .describe('AI-generated suggestions for enhancing the dish presentation.'),
});
export type DishPresentationOutput = z.infer<typeof DishPresentationOutputSchema>;

export async function enhanceDishPresentation(
  input: DishPresentationInput
): Promise<DishPresentationOutput> {
  return enhanceDishPresentationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dishPresentationPrompt',
  input: {schema: DishPresentationInputSchema},
  output: {schema: DishPresentationOutputSchema},
  prompt: `You are a world-class food stylist and culinary expert.

  Given the following details about a dish, suggest ways to enhance its presentation to make it more appealing to customers.

  Dish Name: {{{dishName}}}
  Dish Description: {{{dishDescription}}}
  Current Presentation: {{{currentPresentation}}}

  Focus on visual appeal, arrangement, and plating techniques. Be creative and innovative.
  Suggest specific changes to make the dish more Instagram-worthy and mouth-watering.
  Return the suggested enhancements in a concise paragraph.
  `,
});

const enhanceDishPresentationFlow = ai.defineFlow(
  {
    name: 'enhanceDishPresentationFlow',
    inputSchema: DishPresentationInputSchema,
    outputSchema: DishPresentationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
