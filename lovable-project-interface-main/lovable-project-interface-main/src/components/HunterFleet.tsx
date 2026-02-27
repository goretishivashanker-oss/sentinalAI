import { useEffect, useState } from 'react';
import { Bot, Radar, Target, TerminalSquare, AlertCircle } from 'lucide-react';
import { sentinelApi } from '@/services/apiService';

const HunterFleet = () => {
    const [agents, setAgents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchAgents = async () => {
            const data = await sentinelApi.getHunterAgents();
            if (isMounted) {
                setAgents(data || []);
                setLoading(false);
            }
        };

        fetchAgents();
        const interval = setInterval(fetchAgents, 7000);
        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    if (loading) {
        return (
            <div className="glass rounded-xl border border-border p-6 h-full flex items-center justify-center">
                <span className="text-muted-foreground animate-pulse text-sm">Deploying Hunter Agents...</span>
            </div>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'hunting': return 'text-warning bg-warning/10 border-warning/30';
            case 'analyzing': return 'text-info bg-info/10 border-info/30';
            case 'idle': return 'text-muted-foreground bg-muted border-border';
            default: return 'text-primary bg-primary/10 border-primary/30';
        }
    };

    return (
        <div className="glass rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Proactive Hunter Fleet</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <Radar className="w-3 h-3 text-primary animate-spin-slow" />
                    <span className="text-xs font-mono text-primary">SCANNING SURFACES</span>
                </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
                Autonomous AI agents continuously patrol external attack surfaces, dark web forums, and internal code repositories to preemptively identify and neutralize threats.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {agents.map((agent) => (
                    <div key={agent.id} className="p-4 rounded-lg bg-secondary/30 border border-border/50 hover:border-primary/40 transition-all flex flex-col h-full">
                        <div className="flex items-center justify-between mb-4">
                            <span className="font-bold text-foreground font-mono">{agent.name}</span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border flex items-center gap-1 ${getStatusColor(agent.status)}`}>
                                {agent.status === 'hunting' && <Target className="w-3 h-3" />}
                                {agent.status === 'analyzing' && <TerminalSquare className="w-3 h-3" />}
                                {agent.status}
                            </span>
                        </div>

                        <div className="mb-4">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block mb-1">Domain</span>
                            <span className="text-sm text-foreground/90 bg-background/50 px-2 py-1 rounded inline-block border border-border/30">
                                {agent.domain}
                            </span>
                        </div>

                        <div className="mb-4">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block mb-1">Current Target</span>
                            <span className="text-sm text-primary font-mono bg-primary/5 px-2 py-1 rounded block border border-primary/10 truncate">
                                {agent.target}
                            </span>
                        </div>

                        <div className="mt-auto pt-4 border-t border-border/50">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider flex items-center gap-1 mb-2">
                                <AlertCircle className="w-3 h-3" /> Latest Finding
                            </span>
                            <p className="text-xs text-foreground/70 italic line-clamp-2">
                                "{agent.lastFinding}"
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HunterFleet;
