import { AlertTriangle, Clock, Users } from 'lucide-react';

const problems = [
  {
    icon: AlertTriangle,
    title: 'Alert Overload',
    description: 'Thousands of security alerts generated daily overwhelm security teams and create blind spots.',
    color: 'text-warning',
    glow: 'glow-warning',
  },
  {
    icon: Users,
    title: 'Manual Bottlenecks',
    description: 'Hours spent manually correlating logs, verifying threats, and executing remediation steps.',
    color: 'text-critical',
    glow: 'glow-danger',
  },
  {
    icon: Clock,
    title: 'Delayed Response',
    description: 'Slow reaction times allow critical threats to escalate into full-blown breaches.',
    color: 'text-primary',
    glow: 'glow-primary',
  },
];

const CrisisSection = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">The Cloud Security Crisis</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Modern cloud infrastructures face an unprecedented challenge: the volume and complexity of security events has outpaced human capacity to respond effectively.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {problems.map((p) => (
          <div key={p.title} className={`glass rounded-xl p-8 transition-all hover:scale-[1.02] ${p.glow}`}>
            <p.icon className={`w-10 h-10 mb-5 ${p.color}`} />
            <h3 className="text-xl font-bold mb-3 text-foreground">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CrisisSection;
