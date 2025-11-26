'use server';

import { correctGrammar } from '@/ai/flows/correct-grammar';

type CorrectionData = {
  originalSentence: string;
  correctedSentence: string;
};

type ActionResult = {
  data?: CorrectionData;
  error?: string;
};

export async function correctSentenceAction(sentence: string): Promise<ActionResult> {
  if (!sentence || sentence.trim().length < 3) {
    return { error: 'Please enter a sentence with at least 3 characters.' };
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
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
