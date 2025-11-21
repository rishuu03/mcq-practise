import QuizClient from '@/components/quiz/quiz-client';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Home() {
  const quizBg = PlaceHolderImages.find(p => p.id === 'quiz-background');
  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
       {quizBg && (
        <Image
          src={quizBg.imageUrl}
          alt={quizBg.description}
          data-ai-hint={quizBg.imageHint}
          fill
          className="object-cover opacity-10"
        />
      )}
      <div className="relative p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-2 mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Environmental Science Quiz</h1>
            <p className="text-muted-foreground">Test your knowledge with these multiple-choice questions.</p>
          </div>
          <QuizClient />
        </div>
      </div>
    </div>
  );
}
