import { getServerSessionWrapper } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function ProtectedLayout({ children }) {
  const session = await getServerSessionWrapper();
  if (!session?.user) {
    // With (auth) group, the route is /signin
    redirect("/signin");
  }
  return <section className="mx-auto max-w-5xl px-4 py-6">{children}</section>;
}