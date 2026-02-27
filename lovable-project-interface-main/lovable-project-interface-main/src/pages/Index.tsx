import HeroSection from '@/components/HeroSection';
import CrisisSection from '@/components/CrisisSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import Navbar from '@/components/Navbar';

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <CrisisSection />
    <HowItWorksSection />
    <footer className="py-12 text-center border-t border-border">
      <p className="text-sm text-muted-foreground">
        © 2026 SentinelAI — Autonomous Cloud Security Commander
      </p>
    </footer>
  </div>
);

export default Index;
