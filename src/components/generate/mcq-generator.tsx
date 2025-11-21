'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { generateQuestionsAndCategory } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';

const formSchema = z.object({
  text: z.string().min(50, {
    message: 'Please enter at least 50 characters of text.',
  }),
});

type McqResult = {
  question: string;
  options: string[];
  correctOption: string;
};

export default function McqGenerator() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ mcqs: string; category: { topic: string, subtopic: string }} | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const response = await generateQuestionsAndCategory(values.text);
      if (response.error) {
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: response.error,
        });
      } else if(response.mcqs && response.category) {
        setResult({ mcqs: response.mcqs, category: response.category });
        toast({
          title: 'Generation Complete!',
          description: 'Your MCQs and topic categorization are ready.',
        });
      }
    });
  }
  
  const parseMcqs = (mcqString: string): McqResult[] => {
    if (!mcqString) return [];
    try {
      const questions = mcqString.split(/\n\nQ\d+\./).filter(q => q.trim() !== '');
      
      const fixedQuestions = mcqString.startsWith('Q1.') ? questions : ['Q' + questions[0], ...questions.slice(1)];

      return fixedQuestions.map(qBlock => {
        const lines = ('Q' + qBlock).split('\n').filter(l => l.trim() !== '');
        const question = lines[0]?.replace(/Q\d+\.\s*/, '').trim();
        const options = lines.slice(1, 5).map(opt => opt.trim());
        const correctLine = lines.find(l => l.startsWith('Correct Option:'));
        const correctOption = correctLine?.replace('Correct Option: ', '').trim() || '';
        return { question, options, correctOption };
      });
    } catch (e) {
      console.error("Failed to parse MCQs", e);
      return [];
    }
  };

  const mcqs = result ? parseMcqs(result.mcqs) : [];

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Your Text</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Example:&#10;Question: Environmental Science is the study of:&#10;Answer: Interaction of humans with environment"
                        className="min-h-[200px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && (
         <Card>
            <CardContent className="p-6 text-center">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Generating questions... this may take a moment.</p>
            </CardContent>
         </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Questions</CardTitle>
            <CardDescription>
              Review the multiple-choice questions generated from your text.
            </CardDescription>
             <div className="flex gap-2 pt-2">
                <Badge variant="secondary">Topic: {result.category.topic}</Badge>
                <Badge variant="secondary">Subtopic: {result.category.subtopic}</Badge>
             </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {mcqs.map((mcq, index) => (
                <div key={index} className="p-4 border rounded-lg bg-muted/20 font-code text-sm">
                  <p className="font-medium mb-4">{`${index + 1}. ${mcq.question}`}</p>
                  <ul className="space-y-2">
                    {mcq.options.map((option, optIndex) => (
                      <li key={optIndex} className={`p-2 rounded-md ${option.startsWith(mcq.correctOption) ? 'bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800' : ''}`}>
                        {option}
                      </li>
                    ))}
                  </ul>
                   <p className="text-xs mt-3 text-muted-foreground">Correct Option: {mcq.correctOption}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
