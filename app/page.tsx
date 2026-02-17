"use client";

import { useConvexAuth } from "convex/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const landingOverride = searchParams.get("landing") === "1";
    if (!isLoading && isAuthenticated && !landingOverride) {
      router.push("/classes");
    }
  }, [isAuthenticated, isLoading, router, searchParams]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
        <p className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Agar
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl">
          Understand, don&apos;t answer.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Agar is a school-facing software business that helps educators deploy
          curriculum-aligned AI support at scale. Teachers upload course
          materials, students get guided help, and administrators get visibility
          into learning quality.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/signup">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </section>

      <section className="px-4 py-16 border-t bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-8">Product Walkthrough</h2>
          <p className="mb-6 text-muted-foreground">
            Agar is AI-native: AI is the core product delivery and feedback
            loop, not an add-on feature.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div>
                <h3 className="font-medium">Teachers set up class context</h3>
                <p className="text-muted-foreground mt-1">
                  Upload assignments, rubrics, notes, and standards so AI help
                  is scoped to what is actually taught.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                2
              </div>
              <div>
                <h3 className="font-medium">Agar builds assignment tutors</h3>
                <p className="text-muted-foreground mt-1">
                  Students receive question-level guidance aligned to course
                  materials, with support calibrated for understanding.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                3
              </div>
              <div>
                <h3 className="font-medium">
                  Students work inside learning guardrails
                </h3>
                <p className="text-muted-foreground mt-1">
                  The product emphasizes hints, reasoning, and progression
                  checks instead of one-shot answer generation.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                4
              </div>
              <div>
                <h3 className="font-medium">
                  Educators close the feedback loop
                </h3>
                <p className="text-muted-foreground mt-1">
                  Teachers can spot confusion patterns, identify students who
                  need help, and adjust instruction quickly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Agar */}
      <section className="px-4 py-16 border-t">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-8">Team Behind Agar</h2>
          <div className="mb-8 flex items-center gap-4">
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQHWTBjqdqoyYA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1703503283847?e=1772668800&v=beta&t=cp1AdghDmOuaYBXP_ffiD3BD9P6B-bcO-Xca9mu4gTA"
              alt="Abhay Shukla"
              className="h-10 w-10 shrink-0 rounded-md border object-cover"
            />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Abhay Shukla
              </span>{" "}
              is the sole member building Agar and learning in public.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 border-t bg-muted/30">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-sm text-muted-foreground mb-2">Public pilot</p>
          <h2 className="text-2xl font-semibold mb-4">
            Bring Agar to your program
          </h2>
          <p className="text-muted-foreground mb-6">
            If you run classes and want curriculum-aligned AI support with
            measurable visibility, start a pilot with your team.
          </p>
          <Button asChild size="lg">
            <Link href="/signup">
              Create account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="px-4 py-8 border-t text-center text-sm text-muted-foreground">
        <p>Agar | Understand, don't answer.</p>
      </footer>
    </div>
  );
}
