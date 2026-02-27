import { Ban, KeyRound, RotateCcw, ShieldCheck, Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { RemediationAction } from '@/data/mockData';
import { sentinelApi } from '@/services/apiService';
import { useState, useEffect } from 'react';

const typeIcons = {
  ip_blocking: Ban,
  token_revocation: KeyRound,
  credential_rotation: RotateCcw,
  firewall_update: ShieldCheck,
};

const statusConfig = {
  pending: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted' },
  executing: { icon: Loader2, color: 'text-warning', bg: 'bg-warning/10', spin: true },
  completed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10' },
  failed: { icon: XCircle, color: 'text-critical', bg: 'bg-critical/10' },
};

const RemediationPanel = () => {
  const [actions, setActions] = useState<RemediationAction[]>([]);

  useEffect(() => {
    let isMounted = true;
    const fetchActions = async () => {
      const data = await sentinelApi.getRemediationActions();
      if (isMounted) setActions(data || []);
    };

    fetchActions();
    const intervalId = setInterval(fetchActions, 6000);
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="glass rounded-xl border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Autonomous Remediation</h3>
        <p className="text-xs text-muted-foreground mt-1">AI-executed defensive actions</p>
      </div>
      <div className="relative pl-6">
        <div className="absolute left-[11px] top-4 bottom-4 w-px bg-border/50" />
        {actions.length > 0 ? (
          actions.map((action: RemediationAction, index: number) => {
            const TypeIcon = typeIcons[action.type];
            const sc = statusConfig[action.status];
            const StatusIcon = sc.icon;
            return (
              <div key={action.id} className="relative mb-6 last:mb-0 group">
                {/* Timeline Connector Dot */}
                <div className={`absolute -left-6 top-3 w-2.5 h-2.5 rounded-full border-2 border-background 
                ${action.status === 'executing' ? 'bg-warning animate-pulse' :
                    action.status === 'completed' ? 'bg-success' :
                      action.status === 'failed' ? 'bg-critical' : 'bg-muted-foreground'}`}
                />

                <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30 border border-border/50 group-hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5">
                  <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center flex-shrink-0 border border-border shadow-sm">
                    <TypeIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground text-sm">{action.label}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">ref: {action.alertId}</span>
                      </div>
                      <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full ${sc.bg} border border-current/10`}>
                        <StatusIcon className={`w-3 h-3 ${sc.color} ${(sc as any).spin ? 'animate-spin' : ''}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${sc.color}`}>{action.status}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{action.description}</p>

                    {/* Additional Execution Details based on status */}
                    {action.status === 'executing' && (
                      <div className="w-full h-1 bg-background rounded-full overflow-hidden mt-2">
                        <div className="h-full bg-warning w-2/3 animate-pulse rounded-full" />
                      </div>
                    )}
                    {action.executedAt && (
                      <p className="text-[10px] font-mono text-muted-foreground opacity-60">Executed: {new Date(action.executedAt).toLocaleTimeString()}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-muted-foreground text-sm">
            Listening for autonomous defense events...
          </div>
        )}
      </div>
    </div>
  );
};

export default RemediationPanel;
