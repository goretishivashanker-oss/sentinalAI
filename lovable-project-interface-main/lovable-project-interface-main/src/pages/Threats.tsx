import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { ThreatAlert } from '@/data/mockData';
import { sentinelApi } from '@/services/apiService';
import { Search, Filter } from 'lucide-react';

const severityStyles = {
  critical: 'bg-critical/10 text-critical border-critical/30',
  high: 'bg-warning/10 text-warning border-warning/30',
  medium: 'bg-info/10 text-info border-info/30',
  low: 'bg-muted text-muted-foreground border-border',
};

const Threats = () => {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [threatAlerts, setThreatAlerts] = useState<ThreatAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchThreats = async () => {
      const data = await sentinelApi.getThreats();
      setThreatAlerts(data || []);
      setLoading(false);
    };
    fetchThreats();
  }, []);

  const filtered = threatAlerts.filter((a) => {
    if (filter !== 'all' && a.severity !== filter) return false;
    if (search && !a.type.toLowerCase().includes(search.toLowerCase()) && !a.source.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-12 px-6">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Threat Investigation</h1>
            <p className="text-muted-foreground mt-1">Detailed threat analysis and investigation flows</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-[2]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search threats by IP, Type, CVE..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              {['all', 'critical', 'high', 'medium', 'low'].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${filter === s ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
                    }`}
                >
                  {s.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground animate-pulse">
                Fetching latest threat intelligence...
              </div>
            ) : filtered.length > 0 ? (
              filtered.map((alert: ThreatAlert) => (
                <div key={alert.id} className="glass rounded-xl p-6 border border-border hover:border-primary/20 transition-all">
                  {/* Detailed Threat Header */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="font-mono text-sm text-primary font-bold">{alert.id}</span>
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border border-current/20 ${severityStyles[alert.severity]}`}>
                          {alert.severity}
                        </span>
                        {alert.cve && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-destructive/10 text-destructive border border-destructive/20">
                            {alert.cve}
                          </span>
                        )}
                        {alert.mitreTactic && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-secondary text-muted-foreground border border-border">
                            MITRE: {alert.mitreTactic}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{alert.type}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{alert.description}</p>
                    </div>

                    {/* Risk Score */}
                    <div className="md:text-right flex items-center md:flex-col gap-3 md:gap-0 bg-background/50 p-3 rounded-lg border border-border/50">
                      <div className={`text-3xl font-black font-mono leading-none ${alert.riskScore >= 90 ? 'text-critical' :
                        alert.riskScore >= 70 ? 'text-warning' :
                          alert.riskScore >= 40 ? 'text-info' : 'text-success'
                        }`}>
                        {alert.riskScore}
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Risk Info</div>
                    </div>
                  </div>

                  {/* Threat Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 p-3 rounded-lg bg-secondary/30 border border-border/50">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Source IP / Attacker</span>
                      <span className="font-mono text-xs text-foreground">{alert.source}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Affected Resource</span>
                      <span className="font-mono text-xs text-foreground">{alert.affectedResource || 'Unknown Resource'}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Detection Time (UTC)</span>
                      <span className="font-mono text-xs text-foreground">{new Date(alert.timestamp).toLocaleString('en-US', { timeZone: 'UTC' })}</span>
                    </div>
                  </div>

                  {/* Investigation flow */}
                  <div className="mt-5 pt-5 border-t border-border">
                    <p className="text-xs font-semibold text-muted-foreground mb-3">INVESTIGATION FLOW</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {['Threat Intel Lookup', 'Log Correlation', 'Behavioral Analysis', 'Risk Assessment'].map((step, i) => (
                        <div key={step} className="flex items-center gap-2">
                          <span className={`px-3 py-1.5 rounded-md text-xs font-mono ${i <= 2 ? 'bg-success/10 text-success border border-success/20' : 'bg-secondary text-muted-foreground border border-border'
                            }`}>
                            {step}
                          </span>
                          {i < 3 && <span className="text-primary">→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No active threats matching your filter criteria.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Threats;
