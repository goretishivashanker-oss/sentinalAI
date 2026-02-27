import { useEffect, useState } from 'react';
import { BrainCircuit, Cpu, Zap, Activity } from 'lucide-react';
import { sentinelApi } from '@/services/apiService';

const NeuralEvolution = () => {
    const [metrics, setMetrics] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchMetrics = async () => {
            const data = await sentinelApi.getEvolutionMetrics();
            if (isMounted) {
                setMetrics(data || []);
                setLoading(false);
            }
        };

        fetchMetrics();
        const interval = setInterval(fetchMetrics, 7500);
        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    if (loading) {
        return (
            <div className="glass rounded-xl border border-border p-6 h-full flex items-center justify-center">
                <span className="text-muted-foreground animate-pulse text-sm">Initializing Neural Matrix...</span>
            </div>
        );
    }

    return (
        <div className="glass rounded-xl border border-border p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Autonomous Neural Evolution</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <Activity className="w-3 h-3 text-primary animate-pulse" />
                    <span className="text-xs font-mono text-primary">SELF-LEARNING ACTIVE</span>
                </div>
            </div>

            <div className="space-y-4 flex-grow overflow-y-auto pr-2">
                {metrics.map((metric) => (
                    <div key={metric.id} className="p-4 rounded-lg bg-secondary/30 border border-border/50 hover:border-primary/30 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                                <Cpu className={`w-4 h-4 ${metric.status === 'training' ? 'text-warning animate-pulse' : 'text-success'}`} />
                                <span className="font-semibold text-sm">{metric.model}</span>
                            </div>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase tracking-wider ${metric.status === 'training'
                                ? 'bg-warning/10 text-warning border-warning/20'
                                : 'bg-success/10 text-success border-success/20'
                                }`}>
                                {metric.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-3">
                            <div className="bg-background/50 rounded-md p-2 border border-border/30">
                                <span className="block text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Training Epoch</span>
                                <span className="font-mono text-xs">{metric.epoch}</span>
                            </div>
                            <div className="bg-background/50 rounded-md p-2 border border-border/30">
                                <span className="block text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Accuracy Delta</span>
                                <span className="font-mono text-xs text-success flex items-center gap-1">
                                    <Zap className="w-3 h-3" />
                                    {metric.improvement}
                                </span>
                            </div>
                        </div>

                        <div className="border-t border-border/50 pt-3 mt-1">
                            <span className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Generated Heuristic</span>
                            <p className="text-xs text-foreground/80 leading-relaxed font-mono">
                                {'>'} {metric.heuristic}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NeuralEvolution;
