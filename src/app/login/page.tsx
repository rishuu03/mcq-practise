import { LoginForm } from "@/components/auth/login-form";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Leaf } from "lucide-react";

export default function LoginPage() {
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
              Enter your email below to login to your account
            </p>
          </div>
          <LoginForm />
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="underline">
              Sign up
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
