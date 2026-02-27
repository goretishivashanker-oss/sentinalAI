import { AlertTriangle, ShieldCheck, Activity, Zap, Server, Cloud } from 'lucide-react';
import Navbar from '@/components/Navbar';
import StatCard from '@/components/StatCard';
import AlertsTable from '@/components/AlertsTable';
import RemediationPanel from '@/components/RemediationPanel';
import NeuralEvolution from '@/components/NeuralEvolution';
import LiveActivityMap from '@/components/LiveActivityMap';
import LiveTerminal from '@/components/LiveTerminal';
import WarGames from '@/components/WarGames';
import { sentinelApi } from '@/services/apiService';
import { useState, useEffect } from 'react';

const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchStats = async () => {
      const data = await sentinelApi.getDashboardStats();
      if (data && isMounted) setStats(data);
    };

    fetchStats();
    const intervalId = setInterval(fetchStats, 5000);
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-12 px-6">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Security Dashboard</h1>
            <p className="text-muted-foreground mt-1">Real-time autonomous threat monitoring</p>
          </div>

          {stats ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              <StatCard icon={Activity} label="Total Alerts" value={stats.totalAlerts.toLocaleString()} variant="default" />
              <StatCard icon={AlertTriangle} label="Critical" value={stats.criticalThreats} variant="critical" />
              <StatCard icon={ShieldCheck} label="Mitigated" value={stats.mitigated.toLocaleString()} variant="success" trend="+95.3%" />
              <StatCard icon={Zap} label="Avg Response" value={stats.avgResponseTime} variant="default" />
              <StatCard icon={Server} label="Active Agents" value={stats.activeAgents} variant="default" />
              <StatCard icon={Cloud} label="Cloud Services" value={stats.cloudServices} variant="default" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 animate-pulse">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-24 glass rounded-xl border border-border bg-secondary/20"></div>
              ))}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <AlertsTable />
              <div className="grid md:grid-cols-2 gap-6">
                <LiveActivityMap />
                <WarGames />
              </div>
              <div className="w-full">
                <LiveTerminal />
              </div>
            </div>
            <div className="flex flex-col h-full space-y-6">
              <div className="flex-1 min-h-[400px]">
                <NeuralEvolution />
              </div>
              <div className="flex-1 min-h-[400px]">
                <RemediationPanel />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
