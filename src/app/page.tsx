import { redirect } from "next/navigation";
import { auth } from "~/server/auth";
import WelcomeAnimation from "~/components/WelcomeAnimation";

export default async function Home() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return <WelcomeAnimation />;
}
