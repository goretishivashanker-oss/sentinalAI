import { useEffect, useState } from 'react';
import { Network, Database, Shield, Cloud, Server, ChevronRight } from 'lucide-react';
import { sentinelApi } from '@/services/apiService';

const iconMap: Record<string, React.FC<any>> = {
    'Okta / IAM': Shield,
    'CrowdStrike / EDR': Server,
    'AWS IAM / S3': Database,
    'AWS WAF': Cloud,
    'Azure AD': Shield,
};

const StrategicNexus = () => {
    const [links, setLinks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchLinks = async () => {
            const data = await sentinelApi.getStrategicLinks();
            if (isMounted) {
                setLinks(data || []);
                setLoading(false);
            }
        };

        fetchLinks();
        const interval = setInterval(fetchLinks, 9000);
        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    if (loading) {
        return (
            <div className="glass rounded-xl border border-border p-6 h-full flex items-center justify-center">
                <span className="text-muted-foreground animate-pulse text-sm">Compiling Cross-Domain Intel...</span>
            </div>
        );
    }

    return (
        <div className="glass rounded-xl border border-border p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Network className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Strategic Intelligence Nexus</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs font-mono text-primary">CROSS-DOMAIN CORRELATION</span>
                </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
                AI is proactively linking low-level anomalies across disparate environments to predict and intercept attack chains before lateral movement occurs.
            </p>

            <div className="space-y-6 flex-grow overflow-y-auto pr-2">
                {links.map((link) => {
                    const SourceIcon = iconMap[link.sourceNode] || Database;
                    const TargetIcon = iconMap[link.targetNode] || Database;

                    return (
                        <div key={link.id} className="relative p-4 rounded-lg bg-secondary/20 border border-border/50">
                            {/* Confidence Badge */}
                            <div className="absolute -top-3 -right-3">
                                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-xs font-bold border-2 bg-background ${link.confidence >= 90 ? 'text-critical border-critical/50' :
                                    link.confidence >= 80 ? 'text-warning border-warning/50' :
                                        'text-info border-info/50'
                                    }`}>
                                    {link.confidence}%
                                </span>
                            </div>

                            <p className="text-xs font-mono text-primary mb-4 font-semibold tracking-wide">
                                {link.concept.toUpperCase()}
                            </p>

                            <div className="flex items-center justify-between gap-4">
                                {/* Source Node */}
                                <div className="flex flex-col items-center flex-1">
                                    <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-2 text-muted-foreground">
                                        <SourceIcon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-bold text-center text-foreground uppercase tracking-wider">{link.sourceNode}</span>
                                </div>

                                {/* Link */}
                                <div className="flex-1 flex flex-col items-center relative">
                                    <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent absolute top-1/2 -translate-y-1/2" />
                                    <ChevronRight className="w-4 h-4 text-primary relative z-10 bg-secondary/80 rounded-full" />
                                </div>

                                {/* Target Node */}
                                <div className="flex flex-col items-center flex-1">
                                    <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-2 text-muted-foreground">
                                        <TargetIcon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-bold text-center text-foreground uppercase tracking-wider">{link.targetNode}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StrategicNexus;
