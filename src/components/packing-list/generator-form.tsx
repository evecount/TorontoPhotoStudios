'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getPackingList, FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? 'Generating...' : 'Generate Packing List'}
    </Button>
  );
}

export default function GeneratorForm() {
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(getPackingList, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'success') {
      toast({
        title: 'Success!',
        description: 'Your packing list has been generated.',
      });
      formRef.current?.reset();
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="tripType">Trip Type</Label>
              <Select name="tripType" defaultValue={state.fields?.tripType}>
                <SelectTrigger id="tripType" className="w-full">
                  <SelectValue placeholder="Select a trip type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="couple">Couple</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="destination">Destination</Label>
              <Input
                id="destination"
                name="destination"
                placeholder="e.g., Banff National Park"
                defaultValue={state.fields?.destination}
              />
            </div>
            <div>
              <Label htmlFor="duration">Duration (in days)</Label>
              <Input
                id="duration"
                name="duration"
                type="number"
                placeholder="e.g., 7"
                defaultValue={state.fields?.duration}
              />
            </div>
        </div>

        {state.issues && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              <ul>
                {state.issues.map((issue) => (
                  <li key={issue}>- {issue.split(': ')[1]}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <SubmitButton />
      </form>
      
      {state.packingList && (
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Your Personalized Packing List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
              {state.packingList}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
