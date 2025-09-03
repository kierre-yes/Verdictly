import { type Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "~/server/auth";
import { LoginForm } from "~/app/_components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Verdictly",
  description: "Sign in to your Verdictly account",
};

interface LoginPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();
  const resolvedSearchParams = await searchParams;

  if (session) {
    redirect(resolvedSearchParams.callbackUrl || "/dashboard");
  }

  const mustardYellow = "#D4AF37";
  const darkBlue = "#080e6e";

  return (
    <main 
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12 sm:px-6 lg:px-8"
      style={{
        background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`,
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-8 -left-8 w-96 h-96 bg-white/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/2 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>
      
      <div className="relative z-10">
        <LoginForm callbackUrl={resolvedSearchParams.callbackUrl} />
      </div>
    </main>
  );
}
