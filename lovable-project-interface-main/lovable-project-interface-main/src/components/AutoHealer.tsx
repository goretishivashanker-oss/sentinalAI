import { ShieldCheck, GitCommit, SearchCode, CheckCircle, RefreshCcw, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const AutoHealer = () => {
    const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

    useEffect(() => {
        // Sequence the auto-healing phases
        const timers = [
            setTimeout(() => setPhase(1), 2000), // Detects issue
            setTimeout(() => setPhase(2), 4500), // Generates patch
            setTimeout(() => setPhase(3), 8000), // Deployed
        ];

        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="glass rounded-xl border border-border p-6 mt-8">
            <div className="flex items-center gap-2 mb-6 border-b border-border pb-4">
                <RefreshCcw className={`w-5 h-5 ${phase > 0 ? 'text-primary animate-spin-slow' : 'text-muted-foreground'}`} />
                <h3 className="font-semibold text-foreground text-lg">Neural Architecture Healing</h3>
                <span className="ml-auto text-xs px-2 py-1 rounded bg-secondary text-muted-foreground font-mono">IaC.AutoPatch</span>
            </div>

            <div className="flex flex-col md:flex-row gap-6">

                {/* Vulnerable State */}
                <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <SearchCode className="w-4 h-4" /> Detected Configuration Drift
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-4 font-mono text-xs overflow-hidden border border-border">
                        <div className="text-muted-foreground/50 mb-2">// main.tf (AWS Security Group)</div>
                        <div className="text-foreground">resource "aws_security_group" "web_sg" {'{'}</div>
                        <div className="pl-4 text-foreground">name = "web-server-sg"</div>
                        <div className="pl-4 text-foreground mt-2">ingress {'{'}</div>
                        <div className={`pl-8 ${phase > 0 ? 'bg-destructive/10 text-destructive line-through decoration-destructive' : 'text-foreground'}`}>
                            from_port   = 22
                        </div>
                        <div className={`pl-8 ${phase > 0 ? 'bg-destructive/10 text-destructive line-through decoration-destructive' : 'text-foreground'}`}>
                            to_port     = 22
                        </div>
                        <div className={`pl-8 ${phase > 0 ? 'bg-destructive/10 text-destructive line-through decoration-destructive' : 'text-foreground'}`}>
                            cidr_blocks = ["0.0.0.0/0"] <span className="text-destructive font-bold text-[10px] uppercase ml-2 animate-pulse">&lt;- CRITICAL EXPOSURE</span>
                        </div>
                        <div className="pl-4 text-foreground">{'}'}</div>
                        <div className="text-foreground">{'}'}</div>
                    </div>
                </div>

                {/* Transition / Logic */}
                <div className="flex flex-col items-center justify-center space-y-4 px-2">

                    <div className={`flex flex-col items-center gap-1 transition-opacity ${phase >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                        <div className={`p-2 rounded-full ${phase >= 1 ? 'bg-warning/10 text-warning' : 'bg-secondary text-muted-foreground'}`}>
                            <GitCommit className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold tracking-wider uppercase">Generating Patch</span>
                    </div>

                    <div className={`w-px h-8 bg-gradient-to-b from-transparent to-primary/50 transition-opacity ${phase >= 2 ? 'opacity-100' : 'opacity-0'}`} />

                    <div className={`flex flex-col items-center gap-1 transition-opacity ${phase >= 2 ? 'opacity-100' : 'opacity-30'}`}>
                        <div className={`p-2 rounded-full ${phase >= 2 ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold tracking-wider uppercase text-center">Mathematical<br />Verification</span>
                    </div>

                    <ArrowRight className={`hidden md:block text-muted-foreground transition-all duration-700 ${phase === 3 ? 'text-success translate-x-2' : ''}`} />

                </div>

                {/* Healed State */}
                <div className={`flex-1 space-y-3 transition-opacity duration-1000 ${phase >= 3 ? 'opacity-100' : 'opacity-50 blur-[2px]'}`}>
                    <div className={`flex items-center gap-2 text-sm font-medium ${phase >= 3 ? 'text-success' : 'text-muted-foreground'}`}>
                        <CheckCircle className="w-4 h-4" /> AI-Healed Infrastructure
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-4 font-mono text-xs overflow-hidden border border-success/20 relative">
                        {phase >= 3 && <div className="absolute top-2 right-2 flex gap-1"><span className="w-2 h-2 rounded-full bg-success animate-pulse" /></div>}
                        <div className="text-success/70 mb-2">// main.tf (Mathematical proof generated)</div>
                        <div className="text-foreground">resource "aws_security_group" "web_sg" {'{'}</div>
                        <div className="pl-4 text-foreground">name = "web-server-sg"</div>
                        <div className="pl-4 text-foreground mt-2">ingress {'{'}</div>
                        <div className="pl-8 text-success font-bold bg-success/10 py-0.5">
                            from_port   = 443
                        </div>
                        <div className="pl-8 text-success font-bold bg-success/10 py-0.5">
                            to_port     = 443
                        </div>
                        <div className="pl-8 text-success font-bold bg-success/10 py-0.5">
                            cidr_blocks = ["0.0.0.0/0"]
                        </div>
                        <div className="pl-4 text-foreground">{'}'}</div>
                        <div className="pl-4 text-foreground mt-2 border-t border-dashed border-border/50 pt-2 text-primary/80">
                            # AI generated restricted access block<br />
                        </div>
                        <div className="pl-4 text-primary font-bold">ingress {'{'}</div>
                        <div className="pl-8 text-primary">from_port   = 22</div>
                        <div className="pl-8 text-primary">to_port     = 22</div>
                        <div className="pl-8 text-primary">cidr_blocks = ["10.0.0.0/8"] // Internal VPN only</div>
                        <div className="pl-4 text-primary font-bold">{'}'}</div>
                        <div className="text-foreground">{'}'}</div>
                    </div>
                </div>

            </div>

            <div className="mt-6 text-sm text-muted-foreground">
                When misconfigurations are detected, SentinelAI doesn't just alert admins—it mathematically generates a secure Infrastructure-as-Code (Terraform/CloudFormation) patch, validates it in an ephemeral sandbox, and automatically merges it into production.
            </div>
        </div>
    );
};

export default AutoHealer;
