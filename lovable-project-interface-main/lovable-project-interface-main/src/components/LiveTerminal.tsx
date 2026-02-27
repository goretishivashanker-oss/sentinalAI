import { Terminal, Maximize2, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const terminalLogs = [
    "[SYSTEM] Initializing SentinelAI Core Engine v2.4.1...",
    "[INFO] Loading behavioral heuristics and zero-day signatures...",
    "[OK] Connection established with AWS CloudTrail (us-east-1)",
    "[OK] Global threat intelligence feeds synchronized.",
    ">>> Monitoring 47 cloud services active...",
    "[ALERT] Suspicious activity detected: 45.33.32.156",
    "[ANALYSIS] IP matches known botnet heuristics (Confidence: 94%)",
    "[ACTION] Emitting IPTables block rule across edge firewalls...",
    "[OK] Mitigation successful. Threat contained in 4.2s.",
    "[INFO] Resuming standard horizon scan...",
    ">>> Scanning memory dumps on ec2-i-0a1b2c3d...",
    "[WARNING] Anomalous outbound traffic volume detected.",
    "[ACTION] Inspecting packet headers for exfiltration patterns...",
    "[ANALYSIS] Data signature resembles customer PII.",
    "[CRITICAL] Executing automated network isolation on ec2-i-0a1b2c3d...",
    "[OK] Instance isolated. Security team notified via Slack webhook.",
    "[SYSTEM] Awaiting further anomalies..."
];

const LiveTerminal = () => {
    const [logs, setLogs] = useState<string[]>([]);
    const [isExpanded, setIsExpanded] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let isMounted = true;
        let currentLine = 0;
        let interval: NodeJS.Timeout;

        // Initial burst
        const initialTimer = setTimeout(() => {
            if (isMounted) {
                setLogs(terminalLogs.slice(0, 5));
                currentLine = 5;

                // Slowly type out the rest
                interval = setInterval(() => {
                    if (!isMounted) return;

                    if (currentLine < terminalLogs.length) {
                        setLogs(prev => [...prev, terminalLogs[currentLine]]);
                        currentLine++;
                    } else {
                        // Loop back to the start
                        setLogs(["[SYSTEM] Buffer cleared. Resuming scan..."]);
                        currentLine = 1;
                    }
                }, 2500);
            }
        }, 500);

        return () => {
            isMounted = false;
            clearTimeout(initialTimer);
            if (interval) clearInterval(interval);
        };
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, [logs]);

    const getLogColor = (log: string) => {
        if (log.startsWith('[CRITICAL]') || log.startsWith('[ALERT]')) return 'text-critical';
        if (log.startsWith('[WARNING]')) return 'text-warning';
        if (log.startsWith('[OK]') || log.startsWith('[ACTION]')) return 'text-success';
        if (log.startsWith('[SYSTEM]')) return 'text-primary';
        if (log.startsWith('>>>')) return 'text-muted-foreground italic';
        return 'text-foreground/80';
    };

    return (
        <div className={`glass rounded-xl border border-border flex flex-col transition-all duration-300 ${isExpanded ? 'fixed inset-4 z-[100] bg-background/95 backdrop-blur-xl shadow-2xl pb-4' : 'h-[350px]'}`}>

            {/* Terminal Header */}
            <div className="px-4 py-3 border-b border-border bg-foreground/5 flex items-center justify-between sticky top-0">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary" />
                    <span className="text-xs font-mono font-bold tracking-widest text-muted-foreground uppercase">SentinelAI Kernel Log</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 mr-2">
                        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                        <span className="text-[10px] font-mono text-success">TX/RX LIVE</span>
                    </div>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        {isExpanded ? <X className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            {/* Terminal Body */}
            <div className="p-4 overflow-y-auto font-mono text-sm leading-relaxed flex-grow">
                {logs.map((log, index) => (
                    <div key={index} className="mb-2 last:mb-0 break-words flex gap-3">
                        <span className="text-muted-foreground/50 select-none flex-shrink-0">
                            {String(index + 1).padStart(3, '0')}
                        </span>
                        <span className={getLogColor(log)}>
                            {log}
                        </span>
                    </div>
                ))}
                {/* Blinking cursor */}
                <div className="flex gap-3 mt-2">
                    <span className="text-muted-foreground/50 select-none">...</span>
                    <span className="w-2 h-4 bg-primary animate-pulse inline-block" />
                </div>
                <div ref={bottomRef} />
            </div>
        </div>
    );
};

export default LiveTerminal;
