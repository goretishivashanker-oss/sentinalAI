import { Globe, MapPin, Activity } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sentinelApi } from '@/services/apiService';

const LiveActivityMap = () => {
    const [activeRegions, setActiveRegions] = useState<any[]>([]);

    useEffect(() => {
        let isMounted = true;
        const fetchRegions = async () => {
            const data = await sentinelApi.getMapRegions();
            if (isMounted && data) {
                setActiveRegions(data);
            }
        };

        fetchRegions();
        const interval = setInterval(fetchRegions, 8000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'secure': return 'text-success bg-success/10 border-success/30';
            case 'warning': return 'text-warning bg-warning/10 border-warning/30';
            case 'critical': return 'text-critical bg-critical/10 border-critical/30';
            default: return 'text-muted-foreground bg-muted border-border';
        }
    };

    const getStatusDotColor = (status: string) => {
        switch (status) {
            case 'secure': return 'bg-success';
            case 'warning': return 'bg-warning animate-pulse';
            case 'critical': return 'bg-critical animate-ping';
            default: return 'bg-muted';
        }
    };

    return (
        <div className="glass rounded-xl border border-border p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Global Threat Map</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <Activity className="w-3 h-3 text-primary animate-pulse" />
                    <span className="text-xs font-mono text-primary">LIVE SCAN</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 flex-grow overflow-y-auto pr-2">
                {activeRegions.map((region) => (
                    <div
                        key={region.id}
                        className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-500 ${getStatusColor(region.status)}`}
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative w-8 h-8 rounded-full bg-background/50 flex items-center justify-center border border-current">
                                <MapPin className="w-4 h-4" />
                                <span className={`absolute top-0 right-0 w-2 h-2 rounded-full transform translate-x-1/2 -translate-y-1/2 ${getStatusDotColor(region.status)}`} />
                            </div>
                            <div>
                                <p className="font-semibold text-sm">{region.name}</p>
                                <p className="text-xs font-mono opacity-70 cursor-help" title={`Lat: ${region.lat}, Lng: ${region.lng}`}>{region.id}</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-xs font-bold uppercase tracking-wider">{region.status}</span>
                            <span className="text-[10px] font-mono opacity-70">
                                {region.status === 'secure' ? 'No active threats' : region.status === 'warning' ? 'Anomalies detected' : 'Active remediation'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LiveActivityMap;
