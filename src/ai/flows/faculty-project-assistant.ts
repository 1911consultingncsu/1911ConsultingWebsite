'use server';
/**
 * @fileOverview An AI-powered tool to help faculty members refine research problems into structured consulting project ideas.
 *
 * - facultyProjectAssistant - A function that generates consulting project ideas based on a problem description.
 * - FacultyProjectAssistantInput - The input type for the facultyProjectAssistant function.
 * - FacultyProjectAssistantOutput - The return type for the facultyProjectAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FacultyProjectAssistantInputSchema = z.object({
  problemDescription: z
    .string()
    .describe(
      "A faculty member's research problem or area of concern to be transformed into consulting project ideas."
    ),
});
export type FacultyProjectAssistantInput = z.infer<
  typeof FacultyProjectAssistantInputSchema
>;

const ProjectIdeaSchema = z.object({
  title:
    z.string().describe("A concise and engaging title for the consulting project idea."),
  description:
    z.string().describe(
      "A detailed description of the project, explaining the problem it addresses, the scope, and the proposed approach for a student consulting team."
    ),
  suggestedMethodologies:
    z.array(z.string()).describe(
      "A list of relevant consulting methodologies or approaches that a student team could use (e.g., 'Data Analysis', 'Literature Review', 'Survey Design', 'Process Mapping')."
    ),
  potentialDeliverables:
    z.array(z.string()).describe(
      "A list of tangible outputs a student consulting team could produce (e.g., 'Recommendation Report', 'Presentation Deck', 'Data Dashboard', 'Pilot Program Outline')."
    ),
  estimatedDuration:
    z.string().describe(
      "An estimated timeframe for the project, suitable for a student academic term (e.g., '1 Semester', '8-10 Weeks')."
    ),
});

const FacultyProjectAssistantOutputSchema = z.object({
  projectIdeas:
    z.array(ProjectIdeaSchema).describe(
      "A list of 2-3 distinct and structured consulting project ideas derived from the faculty member's problem description."
    ),
});
export type FacultyProjectAssistantOutput = z.infer<
  typeof FacultyProjectAssistantOutputSchema
>;

export async function facultyProjectAssistant(
  input: FacultyProjectAssistantInput
): Promise<FacultyProjectAssistantOutput> {
  return facultyProjectAssistantFlow(input);
}

const facultyProjectAssistantPrompt = ai.definePrompt({
  name: 'facultyProjectAssistantPrompt',
  input: { schema: FacultyProjectAssistantInputSchema },
  output: { schema: FacultyProjectAssistantOutputSchema },
  prompt: `You are an expert consultant specialized in designing actionable projects for university student consulting teams. Your task is to take a faculty member's research problem and generate 2-3 distinct, structured consulting project ideas that student teams can undertake.

Each project idea should be well-defined, offering a clear scope and potential impact, and be suitable for a student team to execute within an academic term.

Faculty Research Problem: {{{problemDescription}}}

Generate 2-3 distinct consulting project ideas based on the problem description provided. Ensure each idea follows the specified output format with a title, description, suggested methodologies, potential deliverables, and an estimated duration.`,
});

const facultyProjectAssistantFlow = ai.defineFlow(
  {
    name: 'facultyProjectAssistantFlow',
    inputSchema: FacultyProjectAssistantInputSchema,
    outputSchema: FacultyProjectAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await facultyProjectAssistantPrompt(input);
    if (!output) {
      throw new Error('Failed to generate project ideas.');
    }
    return output;
  }
);
