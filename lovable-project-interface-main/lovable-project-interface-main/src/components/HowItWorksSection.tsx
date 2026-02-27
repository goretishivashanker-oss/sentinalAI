import { Radar, Search, BarChart3, ShieldCheck } from 'lucide-react';

const steps = [
  { icon: Radar, title: 'Detect', subtitle: 'Alert Detection', description: 'Identifies suspicious events in real time across cloud infrastructure by ingesting alerts and telemetry.', step: '01' },
  { icon: Search, title: 'Reason', subtitle: 'Log & Behavioral Analysis', description: 'Automatically queries threat intelligence, analyzes logs, and evaluates behavior patterns.', step: '02' },
  { icon: BarChart3, title: 'Assess', subtitle: 'Risk Scoring & Decision', description: 'Calculates dynamic risk score based on gathered evidence and context from multiple sources.', step: '03' },
  { icon: ShieldCheck, title: 'Remediate', subtitle: 'Autonomous Response', description: 'Executes defensive actions and generates comprehensive incident reports automatically.', step: '04' },
];

const HowItWorksSection = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">How SentinelAI Works</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A four-stage autonomous pipeline from detection to remediation.
        </p>
      </div>
      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {steps.map((s, i) => (
          <div key={s.title} className="relative group">
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-primary/40 to-transparent z-0" />
            )}
            <div className="glass rounded-xl p-6 text-center relative z-10 hover:border-glow transition-all">
              <span className="text-xs font-mono text-primary mb-3 block">{s.step}</span>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-1 text-foreground">{s.title}</h3>
              <p className="text-xs font-medium text-primary mb-3">{s.subtitle}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
