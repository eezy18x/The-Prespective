import NavBar from "@/components/NavBar";
import BreakingBanner from "@/components/BreakingBanner";
import HeroSection from "@/components/HeroSection";
import LiveFeed from "@/components/LiveFeed";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <BreakingBanner />
      <NavBar />
      <HeroSection />
      <LiveFeed />
      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-sans">
            Content sourced from CNN & BBC. For informational purposes only.
          </p>
          <p className="text-muted-foreground text-xs font-sans">
            The Perspective © 2026
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
