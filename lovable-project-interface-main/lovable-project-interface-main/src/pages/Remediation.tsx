import Navbar from '@/components/Navbar';
import RemediationPanel from '@/components/RemediationPanel';
import { Ban, KeyRound, RotateCcw, ShieldCheck } from 'lucide-react';

const capabilities = [
  { icon: KeyRound, title: 'Access Token Revocation', description: 'Immediately revokes compromised authentication credentials' },
  { icon: RotateCcw, title: 'Credential Rotation', description: 'Automatically generates and deploys new secure credentials' },
  { icon: Ban, title: 'IP Blocking', description: 'Adds malicious addresses to deny lists across all cloud services' },
  { icon: ShieldCheck, title: 'Firewall Updates', description: 'Modifies security group rules to block attack vectors' },
];

const Remediation = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-20 pb-12 px-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Autonomous Remediation</h1>
          <p className="text-muted-foreground mt-1">AI-executed defensive actions with full transparency</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {capabilities.map((c) => (
            <div key={c.title} className="glass rounded-xl p-6 border border-border hover:border-glow transition-all text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <c.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground">{c.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl">
          <RemediationPanel />
        </div>

        <div className="mt-10 glass rounded-xl p-8 border border-border max-w-3xl">
          <h3 className="text-lg font-bold text-foreground mb-2">Full Transparency & Accountability</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Upon confirming high-confidence threats, SentinelAI autonomously executes defensive actions while maintaining full transparency through structured incident reporting. Every action is logged with complete audit trails ensuring compliance and accountability.
          </p>
        </div>
      </div>
    </main>
  </div>
);

export default Remediation;
