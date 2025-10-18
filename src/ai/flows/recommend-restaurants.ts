'use server';
/**
 * @fileOverview Recommends restaurants to a user based on their past order history.
 *
 * - recommendRestaurants - A function that recommends restaurants to a user.
 * - RecommendRestaurantsInput - The input type for the recommendRestaurants function.
 * - RecommendRestaurantsOutput - The return type for the recommendRestaurants function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendRestaurantsInputSchema = z.object({
  userId: z.string().describe('The ID of the user to recommend restaurants for.'),
  pastOrderHistory: z.array(z.string()).describe('A list of the user\'s past restaurant order history (restaurant names).'),
});
export type RecommendRestaurantsInput = z.infer<typeof RecommendRestaurantsInputSchema>;

const RecommendRestaurantsOutputSchema = z.object({
  recommendedRestaurants: z.array(z.string()).describe('A list of recommended restaurant names.'),
});
export type RecommendRestaurantsOutput = z.infer<typeof RecommendRestaurantsOutputSchema>;

export async function recommendRestaurants(input: RecommendRestaurantsInput): Promise<RecommendRestaurantsOutput> {
  return recommendRestaurantsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendRestaurantsPrompt',
  input: {schema: RecommendRestaurantsInputSchema},
  output: {schema: RecommendRestaurantsOutputSchema},
  prompt: `You are a restaurant recommendation expert. Based on a user's past order history, you will recommend other restaurants that the user might enjoy.

Past Order History:
{{#each pastOrderHistory}}- {{this}}\n{{/each}}

Recommend 3 restaurants the user might enjoy, based on their past order history. Return only the restaurant names.`, // Fixed typo here
});

const recommendRestaurantsFlow = ai.defineFlow(
  {
    name: 'recommendRestaurantsFlow',
    inputSchema: RecommendRestaurantsInputSchema,
    outputSchema: RecommendRestaurantsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
