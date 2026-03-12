"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/auth-provider";
import { Loader2 } from "lucide-react";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // User is authenticated, redirect to dashboard
        router.push("/dashboard");
      } else {
        // User is not authenticated, redirect to welcome page
        router.push("/welcome");
      }
    }
  }, [user, loading, router]);

  // Show loading spinner while checking authentication
  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="animate-spin mr-2" />
      Loading...
    </div>
  );
}
