import GrammarCorrector from '@/components/grammar-corrector';
import { Card, CardContent } from '@/components/ui/card';
import { Feather } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
      <div className="w-full max-w-2xl px-4 py-8 md:px-0">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-3">
             <Feather className="h-10 w-10 text-primary" />
             <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
              LinguaFix
            </h1>
          </div>
          <p className="mt-3 text-lg text-muted-foreground">
            Perfect your writing with the power of AI.
          </p>
        </header>
        <main>
          <Card className="shadow-lg rounded-xl">
            <CardContent className="p-6">
              <GrammarCorrector />
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
