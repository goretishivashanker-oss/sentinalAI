import { ThreatAlert } from '@/data/mockData';
import { sentinelApi } from '@/services/apiService';
import { useState, useEffect } from 'react';

const severityStyles = {
  critical: 'bg-critical/10 text-critical border-critical/30',
  high: 'bg-warning/10 text-warning border-warning/30',
  medium: 'bg-info/10 text-info border-info/30',
  low: 'bg-muted text-muted-foreground border-border',
};

const statusStyles = {
  active: 'bg-critical/10 text-critical',
  investigating: 'bg-warning/10 text-warning',
  mitigated: 'bg-primary/10 text-primary',
  resolved: 'bg-success/10 text-success',
};

const AlertsTable = () => {
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);

  useEffect(() => {
    let isMounted = true;
    const fetchAlerts = async () => {
      const data = await sentinelApi.getThreats();
      if (isMounted) setAlerts(data || []);
    };

    fetchAlerts();
    const intervalId = setInterval(fetchAlerts, 5000);
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="glass rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Live Threat Alerts</h3>
        <span className="text-xs font-mono text-muted-foreground">{alerts.length} alerts</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left px-6 py-3 font-medium">ID</th>
              <th className="text-left px-6 py-3 font-medium">Type</th>
              <th className="text-left px-6 py-3 font-medium">Source Identity</th>
              <th className="text-left px-6 py-3 font-medium">Origin DB</th>
              <th className="text-left px-6 py-3 font-medium">Target Server</th>
              <th className="text-left px-6 py-3 font-medium">Severity</th>
              <th className="text-left px-6 py-3 font-medium">Risk</th>
              <th className="text-left px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {alerts.length > 0 ? (
              alerts.map((alert: ThreatAlert) => (
                <tr key={alert.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-primary text-xs">{alert.id}</td>
                  <td className="px-6 py-4 text-foreground">{alert.type}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{alert.source}</span>
                        {alert.sourceServer && (
                          <span className="text-[10px] font-semibold text-primary/80 bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20">
                            {alert.sourceServer}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {alert.sourceDomain && (
                          <span className="text-[10px] text-muted-foreground bg-secondary/50 px-1.5 py-0.5 rounded border border-border/50 truncate max-w-[140px]" title={alert.sourceDomain}>
                            {alert.sourceDomain}
                          </span>
                        )}
                        {alert.attackerCompany && (
                          <span className="text-[10px] font-semibold text-critical bg-critical/10 px-1.5 py-0.5 rounded border border-critical/30 truncate max-w-[140px]" title={alert.attackerCompany}>
                            {alert.attackerCompany}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-info">{alert.originDatabase || 'Internal Telemetry'}</td>
                  <td className="px-6 py-4 font-mono text-xs text-foreground/80">{alert.affectedResource || 'unknown-host'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${severityStyles[alert.severity]}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full ${alert.riskScore >= 80 ? 'bg-critical' : alert.riskScore >= 50 ? 'bg-warning' : 'bg-success'}`}
                          style={{ width: `${alert.riskScore}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">{alert.riskScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[alert.status]}`}>
                      {alert.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                  Loading threats or no active alerts...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlertsTable;
