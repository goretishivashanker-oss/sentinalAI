import { Swords, Bug, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const WarGames = () => {
    const [simulations, setSimulations] = useState<number>(14290);
    const [activeAttack, setActiveAttack] = useState<string>('DDoS Volumetric');

    useEffect(() => {
        const attacks = ['DDoS Volumetric', 'SQL Injection', 'Zero-Day Payload', 'IAM Misconfig Escape', 'Kubernetes Breakout'];

        const interval = setInterval(() => {
            setSimulations(prev => prev + Math.floor(Math.random() * 5) + 1);
            setActiveAttack(attacks[Math.floor(Math.random() * attacks.length)]);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="glass rounded-xl border border-border p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Swords className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Predictive Threat Simulations</h3>
                </div>
                <div className="px-3 py-1 bg-critical/10 border border-critical/20 rounded-full flex items-center gap-2">
                    <Bug className="w-3 h-3 text-critical animate-bounce" />
                    <span className="text-[10px] font-mono text-critical font-bold uppercase">Red Team Active</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col justify-center my-6">
                <div className="text-center">
                    <div className="text-4xl md:text-5xl font-black font-mono text-foreground tracking-tight mb-2">
                        {simulations.toLocaleString()}
                    </div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                        Simulated Breaches Prevented Today
                    </div>
                </div>

                <div className="mt-8 flex items-center justify-between w-full max-w-sm mx-auto px-4">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full border-2 border-critical/30 bg-critical/10 flex items-center justify-center mb-2">
                            <Bug className="w-6 h-6 text-critical" />
                        </div>
                        <span className="text-xs font-bold text-foreground">Red AI</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center px-4">
                        <span className="text-[10px] font-mono text-muted-foreground whitespace-nowrap mb-1">Testing: {activeAttack}</span>
                        <div className="w-full h-1 bg-border rounded-full overflow-hidden relative">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-critical via-transparent to-primary animate-[slide_1s_linear_infinite]" />
                        </div>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full border-2 border-primary/30 bg-primary/10 flex items-center justify-center mb-2 relative">
                            <div className="absolute -inset-1 rounded-full border border-primary animate-ping opacity-20" />
                            <ShieldAlert className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-xs font-bold text-foreground">Blue AI (Sentinel)</span>
                    </div>
                </div>

                <div className="mt-6 flex justify-center">
                    <div className="flex items-center gap-2 text-xs font-mono text-success bg-success/10 px-3 py-1.5 rounded border border-success/20">
                        <CheckCircle2 className="w-4 h-4" /> 100% Patch Success Rate
                    </div>
                </div>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-auto border-t border-border pt-4">
                Sentinel AI features a continuously running "Red Team AI" that ruthlessly attacks your infrastructure 24/7. When an exploit route is found, Sentinel automatically patches it before a human attacker ever discovers it.
            </p>
        </div>
    );
};

export default WarGames;
