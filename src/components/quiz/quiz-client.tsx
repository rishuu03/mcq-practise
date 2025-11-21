'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, ChevronRight, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';

import part1 from '@/lib/questions/quiz-questions-part1.json';
import part2 from '@/lib/questions/quiz-questions-part2.json';
import part3 from '@/lib/questions/quiz-questions-part3.json';
import part4 from '@/lib/questions/quiz-questions-part4.json';
import part5 from '@/lib/questions/quiz-questions-part5.json';
import part6 from '@/lib/questions/quiz-questions-part6.json';
import part7 from '@/lib/questions/quiz-questions-part7.json';
import part8 from '@/lib/questions/quiz-questions-part8.json';

type Question = {
  question: string;
  options: string[];
  answer: string;
};

type Answer = {
  question: string;
  selected: string;
  correct: string;
  isCorrect: boolean;
};

const allQuestions: Question[] = [
  ...part1.questions,
  ...part2.questions,
  ...part3.questions,
  ...part4.questions,
  ...part5.questions,
  ...part6.questions,
  ...part7.questions,
  ...part8.questions,
];

// Using a smaller number for testing, can be changed to allQuestions.length
const totalQuestions = allQuestions.length > 20 ? 20 : allQuestions.length;
const questions: Question[] = allQuestions.sort(() => 0.5 - Math.random()).slice(0, totalQuestions);


export default function QuizClient() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleNextQuestion = () => {
    if (selectedOption) {
      const isCorrect = selectedOption === currentQuestion.answer;
      const newAnswer: Answer = {
        question: currentQuestion.question,
        selected: selectedOption,
        correct: currentQuestion.answer,
        isCorrect: isCorrect,
      };
      const updatedAnswers = [...answers, newAnswer];
      setAnswers(updatedAnswers);
      setSelectedOption(null);

      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setIsFinished(true);
      }
    }
  };

  const restartQuiz = () => {
    // Re-shuffle and slice questions for a new quiz
    const newQuestions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, totalQuestions);
    // This part is tricky in React strict mode as `questions` is a constant.
    // For this implementation, we'll just reset the state and the user can refresh for new questions.
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setIsFinished(false);
    // window.location.reload(); // A bit of a heavy-handed approach
  };

  const score = answers.filter(a => a.isCorrect).length;

  if (isFinished) {
    const scorePercentage = (score / totalQuestions) * 100;
    return (
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Quiz Completed!</CardTitle>
          <CardDescription className="text-lg">You have successfully finished the quiz.</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="space-y-2">
            <p className="text-2xl font-semibold">Your Score:</p>
            <p className="text-5xl font-bold text-primary">{score} / {totalQuestions}</p>
            <p className="text-xl text-muted-foreground">({scorePercentage.toFixed(2)}%)</p>
          </div>
          <Button onClick={restartQuiz} size="lg">
            <RotateCw className="mr-2 h-5 w-5" />
            Restart Quiz
          </Button>

          <div className="text-left pt-6">
            <h3 className="text-xl font-bold mb-4">Review Your Answers</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4">
              {answers.map((ans, index) => (
                <div key={index} className={cn("p-4 rounded-lg border", ans.isCorrect ? 'border-green-300 bg-green-50 dark:bg-green-900/20' : 'border-red-300 bg-red-50 dark:bg-red-900/20')}>
                  <p className="font-semibold mb-2">{index + 1}. {ans.question}</p>
                  <div className="flex items-center gap-2">
                    {ans.isCorrect ? <CheckCircle className="h-5 w-5 text-green-600" /> : <XCircle className="h-5 w-5 text-red-600" />}
                    <p className={cn(ans.isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400')}>
                      Your answer: {ans.selected}
                    </p>
                  </div>
                  {!ans.isCorrect && (
                    <div className="flex items-center gap-2 mt-1">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <p className="text-green-700 dark:text-green-400">Correct answer: {ans.correct}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentQuestion) {
    return (
        <Card>
            <CardContent className="p-6 text-center">
                <p className="mt-4 text-muted-foreground">Loading questions...</p>
            </CardContent>
         </Card>
    )
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Question {currentQuestionIndex + 1} of {totalQuestions}</CardTitle>
        <Progress value={((currentQuestionIndex + 1) / totalQuestions) * 100} className="mt-2" />
        <CardDescription className="pt-6 text-lg font-semibold">{currentQuestion.question}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedOption || ''}
          onValueChange={setSelectedOption}
          className="space-y-3"
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center">
                <RadioGroupItem value={option} id={`option-${index}`} className="peer sr-only" />
                <Label 
                    htmlFor={`option-${index}`} 
                    className="flex w-full items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                    {option}
                    <CheckCircle className="hidden h-6 w-6 text-primary peer-data-[state=checked]:block" />
                </Label>
            </div>
          ))}
        </RadioGroup>
        <div className="mt-6 flex justify-end">
          <Button onClick={handleNextQuestion} disabled={!selectedOption}>
            {currentQuestionIndex < totalQuestions - 1 ? 'Next' : 'Finish'}
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
