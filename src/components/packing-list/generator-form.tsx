'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getTripPlan, FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? 'Generating Plan...' : 'Generate Trip Plan'}
    </Button>
  );
}

export default function GeneratorForm() {
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(getTripPlan, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'success') {
      toast({
        title: 'Success!',
        description: 'Your trip plan has been generated.',
      });
      // We don't reset the form here so the user can see their original request.
    } else if (state.message && state.message !== 'Please fix the errors below.') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <form ref={formRef} action={formAction} className="space-y-6">
        <div>
          <Label htmlFor="tripDescription">Describe your ideal trip</Label>
          <Textarea
            id="tripDescription"
            name="tripDescription"
            placeholder="e.g., 'A 5-day family-friendly RV trip near Banff. We love easy hikes, beautiful lakes, and campfires. Our budget is moderate.'"
            defaultValue={state.fields?.tripDescription}
            className="min-h-[120px]"
          />
        </div>

        {state.issues && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              <ul>
                {state.issues.map((issue) => (
                  <li key={issue}>- {issue.split(': ')[1] || issue}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <SubmitButton />
      </form>
      
      {state.tripPlan && (
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Your Personalized Trip Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
              {state.tripPlan}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
