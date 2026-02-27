import { Shield, ArrowRight, Zap, Eye, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '@/assets/hero-bg.png';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>
      <div className="absolute inset-0 gradient-radial" />

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Autonomous Cloud Security</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1]">
          <span className="text-foreground">Sentinel</span>
          <span className="text-primary text-glow">AI</span>
          <br />
          <span className="text-3xl md:text-4xl font-semibold text-muted-foreground">
            Autonomous Cloud Security Commander
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          An agentic AI system that autonomously detects, investigates, and neutralizes cloud security threats in real time—transforming cybersecurity from reactive monitoring to{' '}
          <span className="text-primary font-semibold">proactive defense</span>.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-base transition-all hover:scale-105 glow-primary"
          >
            Launch Dashboard
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/architecture"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border bg-secondary text-secondary-foreground font-semibold text-base transition-all hover:bg-secondary/80"
          >
            View Architecture
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto">
          {[
            { icon: Eye, label: 'Threats Detected', value: '1,247' },
            { icon: Lock, label: 'Auto-Mitigated', value: '1,189' },
            { icon: Zap, label: 'Avg Response', value: '4.2s' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <stat.icon className="w-5 h-5 text-primary" />
              <span className="text-2xl font-bold font-mono text-foreground">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
