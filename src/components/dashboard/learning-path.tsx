'use client';

import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getLearningPath } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';

type QuizData = {
  topic: string;
  score: number;
};

export default function LearningPath({ quizData }: { quizData: QuizData[] }) {
  const [isPending, startTransition] = useTransition();
  const [path, setPath] = useState<string[] | null>(null);
  const { toast } = useToast();

  const handleGeneratePath = () => {
    startTransition(async () => {
      const quizHistory = quizData
        .map((d) => `Topic: ${d.topic}, Score: ${d.score}/100`)
        .join('\n');
      
      const result = await getLearningPath(quizHistory);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else if (result.learningPath) {
        const pathItems = result.learningPath.split('\n').filter(item => item.trim() !== '' && !item.toLowerCase().includes('learning path'));
        setPath(pathItems);
        toast({
          title: 'Success!',
          description: 'Your personalized learning path has been generated.',
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personalized Learning Path</CardTitle>
        <CardDescription>Your tailored plan to master Environmental Science.</CardDescription>
      </CardHeader>
      <CardContent>
        {path ? (
          <div className="space-y-4">
             <p className="text-sm font-medium">Based on your results, here are your next steps:</p>
            <ul className="space-y-3">
              {path.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Checkbox id={`step-${index}`} />
                  <Label htmlFor={`step-${index}`} className="text-sm font-normal text-muted-foreground">{item.replace(/^\d+\.\s*/, '')}</Label>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center space-y-4 p-4 border-2 border-dashed rounded-lg">
            <p className="text-sm text-muted-foreground">
              Generate a custom learning path based on your quiz performance to focus on areas that need improvement.
            </p>
            <Button onClick={handleGeneratePath} disabled={isPending}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Generate Path
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
