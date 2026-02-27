import { Fingerprint, Lock, Key, ShieldCheck, Database, ArrowRight } from 'lucide-react';

const ZeroKnowledgePanel = () => {
    return (
        <div className="glass rounded-xl border border-border p-6 relative overflow-hidden">
            {/* Background Graphic */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-5 pointer-events-none">
                <Fingerprint className="w-64 h-64" />
            </div>

            <div className="flex items-center gap-2 mb-6">
                <Fingerprint className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground text-lg">Zero-Knowledge Architecture</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6 relative z-10">

                {/* Step 1: Client Env */}
                <div className="flex flex-col items-center text-center p-4 rounded-xl bg-secondary/30 border border-border/50">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <Database className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Your Environment</h4>
                    <p className="text-xs text-muted-foreground">Raw data (logs, PII) is homomorphically encrypted before leaving your cloud.</p>
                    <div className="mt-4 px-3 py-1 bg-background border border-border rounded font-mono text-[10px] text-muted-foreground w-full truncate">
                        &#123; "user": "admin", "ip": "10.0..." &#125;
                    </div>
                </div>

                {/* Arrow 1 */}
                <div className="hidden md:flex items-center justify-center">
                    <div className="flex flex-col items-center gap-1">
                        <Lock className="w-4 h-4 text-warning" />
                        <div className="w-full h-px bg-warning w-16 relative">
                            <div className="absolute top-1/2 right-0 w-2 h-2 border-t border-r border-warning transform rotate-45 -translate-y-1/2"></div>
                        </div>
                        <span className="text-[9px] uppercase font-bold text-warning tracking-widest">Encrypted Stream</span>
                    </div>
                </div>

                {/* Step 2: SentinelAI Core */}
                <div className="flex flex-col items-center text-center p-4 rounded-xl bg-secondary/30 border border-border/50 relative">
                    <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded bg-success/10 border border-success/20">
                        <ShieldCheck className="w-3 h-3 text-success" />
                        <span className="text-[8px] font-bold text-success uppercase">0% Decrypted</span>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center mb-3">
                        <Key className="w-6 h-6 text-warning" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Sentinel AI Engine</h4>
                    <p className="text-xs text-muted-foreground">Neural nets analyze the ciphertext directly. We never see your raw data.</p>
                    <div className="mt-4 px-3 py-1 bg-background border border-warning/30 rounded font-mono text-[10px] text-warning truncate w-full">
                        0x8F9A2... [COMPUTING] ...4B1C2
                    </div>
                </div>

            </div>

            <div className="mt-6 pt-4 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    <strong className="text-foreground">Total Privacy.</strong> SentinelAI utilizes Fully Homomorphic Encryption (FHE) to detect threats and generate remediation steps on encrypted data. We provide military-grade security without ever requiring access to your plaintext sensitive information.
                </p>
            </div>

        </div>
    );
};

export default ZeroKnowledgePanel;
