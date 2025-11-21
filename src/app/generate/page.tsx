import McqGenerator from "@/components/generate/mcq-generator";

export default function GeneratePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">MCQ Generator</h1>
          <p className="text-muted-foreground">
            Paste your Environmental Science questions and answers below to generate multiple-choice questions automatically.
          </p>
        </div>
        <McqGenerator />
      </div>
    </div>
  );
}
