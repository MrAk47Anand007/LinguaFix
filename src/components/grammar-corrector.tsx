'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { correctSentenceAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Wand2, Terminal } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  sentence: z.string().trim().min(3, {
    message: 'Please enter a sentence with at least 3 characters.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

type CorrectionResult = {
  originalSentence: string;
  correctedSentence: string;
};

export default function GrammarCorrector() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CorrectionResult | null>(null);
  const [apiKeyError, setApiKeyError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sentence: '',
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setResult(null);
    setApiKeyError(null);

    const response = await correctSentenceAction(data.sentence);

    if (response.error) {
       if (response.error.includes('API key')) {
        setApiKeyError(response.error);
      } else {
        toast({
          variant: 'destructive',
          title: 'Oops!',
          description: response.error,
        });
      }
    } else if (response.data) {
      setResult(response.data);
    }

    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      {apiKeyError && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Action Required</AlertTitle>
          <AlertDescription>
            {apiKeyError}{' '}
            <Link href="/settings" className="font-bold underline">
              Go to Settings
            </Link>
          </AlertDescription>
        </Alert>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="sentence"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="Enter a sentence to correct, for example: 'he walk to the store yesteday.'"
                    className="h-36 resize-none text-base"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading || !!apiKeyError} className="w-full text-lg py-6">
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-5 w-5" />
            )}
            Fix Grammar
          </Button>
        </form>
      </Form>

      {isLoading && (
        <div className="space-y-4 pt-4">
           <Skeleton className="h-6 w-1/3" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
          </div>
        </div>
      )}

      {result && !isLoading && (
        <div className="space-y-4 animate-fade-in pt-4">
          <h3 className="text-xl font-semibold text-foreground">Correction:</h3>
          <div className="rounded-lg border bg-accent/10 p-4">
            <p className="text-lg text-foreground">{result.correctedSentence}</p>
          </div>
        </div>
      )}
    </div>
  );
}
