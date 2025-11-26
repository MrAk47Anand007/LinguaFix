'use server';

import { correctGrammar } from '@/ai/flows/correct-grammar';
import { promises as fs } from 'fs';
import { revalidatePath } from 'next/cache';

type CorrectionData = {
  originalSentence: string;
  correctedSentence: string;
};

type ActionResult = {
  data?: CorrectionData;
  error?: string;
  success?: boolean;
};

export async function correctSentenceAction(sentence: string): Promise<ActionResult> {
  if (!sentence || sentence.trim().length < 3) {
    return { error: 'Please enter a sentence with at least 3 characters.' };
  }

  if (!process.env.GEMINI_API_KEY) {
    return { error: 'Gemini API key is not set. Please add it on the settings page.' };
  }

  try {
    const result = await correctGrammar({ sentence });
    if (!result.correctedSentence) {
      return { error: 'Could not generate a correction. Please try a different sentence.' };
    }
    return {
      data: {
        originalSentence: sentence,
        correctedSentence: result.correctedSentence,
      },
    };
  } catch (e) {
    console.error(e);
    // Check for specific error message indicating an invalid API key.
    if (e instanceof Error && e.message.includes('API key not valid')) {
       return { error: 'Your Gemini API key is invalid. Please check it on the settings page.' };
    }
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}


export async function saveApiKeyAction(apiKey: string): Promise<ActionResult> {
  if (!apiKey || apiKey.trim().length === 0) {
    return { error: 'Please enter a valid API key.' };
  }
  
  try {
    // In a real app, this should be stored securely and not in a .env.local file.
    // For this prototype, we write it to .env.local
    await fs.writeFile('.env.local', `GEMINI_API_KEY=${apiKey}\n`);

    // In a real application, you'd want to restart the server for the new .env to be picked up.
    // Next.js dev server should pick it up, but for production this would be more complex.
    
    revalidatePath('/settings'); // Revalidate settings page
    revalidatePath('/'); // Revalidate home page

    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to save the API key. Please try again.' };
  }
}