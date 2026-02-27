import { Cloud, Brain, Shield, Database, Cpu, Wifi } from 'lucide-react';

const layers = [
  {
    title: 'Cloud Integrations',
    icon: Cloud,
    items: ['AWS CloudTrail', 'Azure Monitor', 'GCP Logging', 'SaaS Connectors'],
    description: 'Native connectors for AWS, Azure, GCP, and major SaaS platforms',
  },
  {
    title: 'Threat Intelligence',
    icon: Wifi,
    items: ['IP Reputation', 'Domain Blacklists', 'CVE Databases', 'OSINT Feeds'],
    description: 'Real-time feeds from commercial and open-source security databases',
  },
  {
    title: 'Agentic AI Engine',
    icon: Brain,
    items: ['Multi-Step Reasoning', 'Log Correlation', 'Behavioral Analysis', 'Risk Scoring'],
    description: 'Autonomous decision-making framework with full audit trails',
  },
  {
    title: 'Remediation Modules',
    icon: Shield,
    items: ['Token Revocation', 'Credential Rotation', 'IP Blocking', 'Firewall Updates'],
    description: 'Automated action executors for credential management and access control',
  },
];

const ArchitectureDiagram = () => (
  <section className="py-16">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Technical Architecture</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Designed for enterprise deployment with full audit trails, role-based access control, and compliance reporting.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {layers.map((layer, i) => (
          <div key={layer.title} className="glass rounded-xl p-6 border border-border hover:border-glow transition-all">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <layer.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-1">{layer.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{layer.description}</p>
                <div className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span key={item} className="px-3 py-1.5 rounded-md bg-secondary text-xs font-mono text-secondary-foreground border border-border">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {i < layers.length - 1 && (
              <div className="flex justify-center mt-4">
                <div className="w-px h-6 bg-primary/30" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ArchitectureDiagram;
