import Navbar from '@/components/Navbar';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';
import EchoChamber from '@/components/EchoChamber';
import AutoHealer from '@/components/AutoHealer';
import ZeroKnowledgePanel from '@/components/ZeroKnowledgePanel';
import StrategicNexus from '@/components/StrategicNexus';
import HunterFleet from '@/components/HunterFleet';
import { Shield, Eye, Scaling } from 'lucide-react';

const futures = [
  { icon: Shield, title: 'Proactive Defense', description: 'Threats neutralized before human teams can respond' },
  { icon: Scaling, title: 'Scalable Protection', description: 'Handles thousands of alerts simultaneously without performance degradation' },
  { icon: Eye, title: 'Complete Transparency', description: 'Audit trails and incident reports ensure accountability and compliance' },
];

const Architecture = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-20 pb-12">
      <ArchitectureDiagram />

      <section className="py-12 px-6">
        <div className="container mx-auto max-w-5xl space-y-12">
          <StrategicNexus />
          <HunterFleet />
        </div>
      </section>

      <section className="py-16 px-6 bg-secondary/5 border-t border-b border-border">
        <div className="container mx-auto max-w-5xl space-y-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Next-Generation Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">SentinelAI employs cutting-edge tactical defensive maneuvers that don't currently exist in commercial enterprise platforms.</p>
          </div>

          <ZeroKnowledgePanel />
          <EchoChamber />
          <AutoHealer />
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">The Future of Cybersecurity</h2>
          <blockquote className="text-lg text-muted-foreground italic max-w-3xl mx-auto mb-12">
            "SentinelAI represents a fundamental shift—from AI that assists analysts to AI that actively defends infrastructure with speed, precision, and accountability."
          </blockquote>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {futures.map((f) => (
              <div key={f.title} className="glass rounded-xl p-8 border border-border hover:border-glow transition-all">
                <f.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  </div>
);

export default Architecture;
