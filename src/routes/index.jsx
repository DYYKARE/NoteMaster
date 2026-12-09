import { createFileRoute } from "@tanstack/react-router";
import SiteNav from "@/components/landing/SiteNav";
import Hero from "@/components/landing/Hero";
import Showcase from "@/components/landing/Showcase";
import StudioGrid from "@/components/landing/StudioGrid";
import Steps from "@/components/landing/Steps";
import SiteFooter from "@/components/landing/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NoteMaster — turn anything into understanding" },
      {
        name: "description",
        content:
          "Add PDFs, links and notes to a notebook. NoteMaster by FlashFlow Study answers with citations and builds study guides, flashcards, quizzes and audio overviews from your own material.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <Showcase />
        <StudioGrid />
        <Steps />
      </main>
      <SiteFooter />
    </div>
  );
}