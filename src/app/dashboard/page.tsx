import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QuizHistoryChart } from "@/components/dashboard/quiz-history-chart";
import LearningPath from "@/components/dashboard/learning-path";

const quizData = [
  { topic: 'Ecosystems', score: 85, total: 100 },
  { topic: 'Biodiversity', score: 60, total: 100 },
  { topic: 'Pollution', score: 72, total: 100 },
  { topic: 'Climate Change', score: 90, total: 100 },
  { topic: 'Conservation', score: 55, total: 100 },
];

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's a summary of your progress.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quiz Performance</CardTitle>
              <CardDescription>Your scores across different topics.</CardDescription>
            </CardHeader>
            <CardContent>
              <QuizHistoryChart data={quizData} />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <LearningPath quizData={quizData} />
        </div>
      </div>
    </div>
  );
}
