'use server';
/**
 * @fileOverview A Genkit flow for extracting table and column names from a natural language query.
 *
 * - naturalLanguageLineageQuery - A function that processes a natural language question to extract table and column names.
 * - NaturalLanguageLineageQueryInput - The input type for the naturalLanguageLineageQuery function.
 * - NaturalLanguageLineageQueryOutput - The return type for the naturalLanguageLineageQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NaturalLanguageLineageQueryInputSchema = z.object({
  question: z.string().describe('The natural language question about data lineage.'),
});
export type NaturalLanguageLineageQueryInput = z.infer<typeof NaturalLanguageLineageQueryInputSchema>;

const NaturalLanguageLineageQueryOutputSchema = z.object({
  tableName: z.string().describe('The extracted table name. If not found, it should be an empty string.'),
  columnName: z.string().describe('The extracted column name. If not found, it should be an empty string.'),
});
export type NaturalLanguageLineageQueryOutput = z.infer<typeof NaturalLanguageLineageQueryOutputSchema>;

export async function naturalLanguageLineageQuery(input: NaturalLanguageLineageQueryInput): Promise<NaturalLanguageLineageQueryOutput> {
  return naturalLanguageLineageQueryFlow(input);
}

const extractLineagePrompt = ai.definePrompt({
  name: 'extractLineagePrompt',
  input: {schema: NaturalLanguageLineageQueryInputSchema},
  output: {schema: NaturalLanguageLineageQueryOutputSchema},
  prompt: `You are an expert in understanding data lineage queries.
Extract the table name and column name from the following natural language question.
The output should be a JSON object with 'tableName' and 'columnName' fields.
If you cannot find a specific table or column, return an empty string for that field.

Question: {{{question}}}

Example:
User: "what uses customers.ltv?"
Output: {"tableName": "customers", "columnName": "ltv"}

User: "show me lineage for order_details.price"
Output: {"tableName": "order_details", "columnName": "price"}

User: "what is the source of user_profiles.email?"
Output: {"tableName": "user_profiles", "columnName": "email"}

User: "what uses customer data?"
Output: {"tableName": "", "columnName": ""}`,
});

const naturalLanguageLineageQueryFlow = ai.defineFlow(
  {
    name: 'naturalLanguageLineageQueryFlow',
    inputSchema: NaturalLanguageLineageQueryInputSchema,
    outputSchema: NaturalLanguageLineageQueryOutputSchema,
  },
  async (input) => {
    const {output} = await extractLineagePrompt(input);
    return output!;
  }
);
