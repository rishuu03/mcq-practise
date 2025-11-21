import { SignupForm } from "@/components/auth/signup-form";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Leaf } from "lucide-react";

export default function SignupPage() {
  const authBg = PlaceHolderImages.find(p => p.id === 'auth-background');

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Link href="/" className="flex items-center gap-2 justify-center mb-4">
                <Leaf className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold">EcoLearn AI</h1>
            </Link>
            <p className="text-balance text-muted-foreground">
              Create an account to start your learning journey
            </p>
          </div>
          <SignupForm />
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {authBg && (
          <Image
            src={authBg.imageUrl}
            alt={authBg.description}
            data-ai-hint={authBg.imageHint}
            fill
            className="object-cover"
          />
        )}
      </div>
    </div>
  );
}
