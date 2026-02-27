import {
    threatAlerts,
    remediationActions,
    dashboardStats,
    regions,
    evolutionMetrics,
    hunterAgents,
    ThreatAlert,
    RemediationAction,
    setThreatAlerts,
    setRemediationActions
} from './data';

const generateRandomId = (prefix: string) => `${prefix}-${Math.floor(Math.random() * 10000)}`;

export const startSimulationEngine = () => {
    console.log('[SYSTEM] Starting Autonomous Simulation Engine...');

    // 1. Threat Spawner (Every 8 seconds)
    setInterval(() => {
        const types = ['SQL Injection', 'Brute Force', 'Data Exfiltration', 'Zero-Day Exploit', 'Ransomware Dropper', 'Local Privilege Escalation', 'Cloud Storage Ransomware', 'Unauthorized Bucket Access'];
        const randomType = types[Math.floor(Math.random() * types.length)]!;

        const servers = ['web-frontend-01', 'api-gateway-prod', 'auth-service-db', 'payment-processor', 'jumpbox-bastion', 'sso-portal-main', 'vpc-internal-net', 's3-customer-assets-bucket', 'azure-ml-blob-storage', 'gcs-finance-backups'];
        const randomServer = servers[Math.floor(Math.random() * servers.length)]!;

        const databases = ['ThreatFox OSINT', 'AlienVault OTX', 'Internal Honeypot DB', 'CrowdStrike Intel', 'CISA KEV Catalog', 'DarkWeb Leak Forums'];
        const randomDatabase = databases[Math.floor(Math.random() * databases.length)]!;

        const domains = ['evil-corp-net.ru', 'free-movies-hd.tk', 'crypto-wallet-verify.com', 'admin-login-portal.net', 'tor-exit-node-tx.org', 'compromised-vendor.io'];
        const randomDomain = Math.random() > 0.3 ? domains[Math.floor(Math.random() * domains.length)] : undefined;

        const companies = ['Lazarus Group', 'REvil', 'Conti Syndicate', 'Fancy Bear (APT28)', 'DarkSide Offshoot', 'Anonymous Proxy Corp'];
        const randomCompany = Math.random() > 0.4 ? companies[Math.floor(Math.random() * companies.length)] : undefined;

        const sourceServers = ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'External Node A', 'Proxy B'];
        const randomSourceServer = Math.random() > 0.2 ? sourceServers[Math.floor(Math.random() * sourceServers.length)] : undefined;

        const newAlert: ThreatAlert = {
            id: generateRandomId('ALT'),
            timestamp: new Date().toISOString(),
            type: randomType,
            source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
            severity: Math.random() > 0.8 ? 'critical' : (Math.random() > 0.5 ? 'high' : 'medium'),
            status: 'active',
            description: `Automated testing payload detected matching ${randomType} signatures.`,
            riskScore: Math.floor(Math.random() * 40) + 50,
            affectedResource: randomServer,
            originDatabase: randomDatabase,
            ...(randomDomain ? { sourceDomain: randomDomain } : {}),
            ...(randomCompany ? { attackerCompany: randomCompany } : {}),
            ...(randomSourceServer ? { sourceServer: randomSourceServer } : {}),
        };

        // Prepend and cap array size using reassignment to avoid memory leaks
        setThreatAlerts([newAlert, ...threatAlerts].slice(0, 50));

        dashboardStats.totalAlerts++;
        if (newAlert.severity === 'critical') dashboardStats.criticalThreats++;

    }, 8000);

    // 2. Auto-Mitigation (Every 5 seconds)
    setInterval(() => {
        const activeAlertIdx = threatAlerts.findIndex(a => a.status === 'active');
        if (activeAlertIdx !== -1) {
            const activeAlert = threatAlerts[activeAlertIdx]!;

            // Re-assign array to trigger clear reference update
            setThreatAlerts([
                ...threatAlerts.slice(0, activeAlertIdx),
                { ...activeAlert, status: 'investigating' },
                ...threatAlerts.slice(activeAlertIdx + 1)
            ]);

            // Create remediation after short delay
            setTimeout(() => {
                const mitigatingAlertIdx = threatAlerts.findIndex(a => a.id === activeAlert.id);
                if (mitigatingAlertIdx !== -1) {
                    setThreatAlerts([
                        ...threatAlerts.slice(0, mitigatingAlertIdx),
                        { ...threatAlerts[mitigatingAlertIdx]!, status: 'mitigated' },
                        ...threatAlerts.slice(mitigatingAlertIdx + 1)
                    ]);
                }

                dashboardStats.mitigated++;
                if (activeAlert.severity === 'critical') {
                    dashboardStats.criticalThreats = Math.max(0, dashboardStats.criticalThreats - 1);
                }

                const isCloudStorage = activeAlert.affectedResource?.includes('bucket') || activeAlert.affectedResource?.includes('blob');

                const newRemediation: RemediationAction = {
                    id: generateRandomId('REM'),
                    type: isCloudStorage ? 'token_revocation' : 'ip_blocking',
                    label: isCloudStorage ? `Lockdown ${activeAlert.affectedResource}` : `Auto-Block IP ${activeAlert.source}`,
                    description: isCloudStorage
                        ? `Revoked compromised tokens and blocked IP ${activeAlert.source} from altering cloud storage.`
                        : `Auto-generated IP block rule applied to edge firewalls to mitigate ${activeAlert.type}`,
                    status: 'completed',
                    alertId: activeAlert.id,
                    executedAt: new Date().toISOString()
                };

                setRemediationActions([newRemediation, ...remediationActions].slice(0, 30));

            }, 3000);
        }
    }, 5000);

    // 3. Update Map Regions (Every 6 seconds)
    setInterval(() => {
        regions.forEach(r => {
            if (Math.random() > 0.7) {
                const statuses = ['secure', 'secure', 'warning', 'critical']; // Weighted toward secure
                r.status = statuses[Math.floor(Math.random() * statuses.length)]!;
            }
        });
    }, 6000);

    // 4. Update Evolution Metrics (Every 4 seconds)
    setInterval(() => {
        evolutionMetrics.forEach(m => {
            if (m.status === 'training' && Math.random() > 0.3) {
                m.epoch += Math.floor(Math.random() * 50) + 10;
                if (m.epoch > 2000) {
                    m.status = 'deployed';
                    m.improvement = `+${(Math.random() * 5 + 1).toFixed(1)}% accuracy`;
                }
            } else if (m.status === 'deployed' && Math.random() > 0.9) { // 10% chance to start training a new version
                m.status = 'training';
                m.epoch = 0;
            }
        });
    }, 4000);

    // 5. Update Hunter Agents (Every 7 seconds)
    setInterval(() => {
        hunterAgents.forEach(a => {
            if (Math.random() > 0.5) {
                const statuses: ('hunting' | 'analyzing' | 'idle')[] = ['hunting', 'analyzing', 'idle'];
                a.status = statuses[Math.floor(Math.random() * statuses.length)]!;
                if (a.status === 'analyzing') {
                    a.lastFinding = `Analyzing new anomaly in ${a.domain}... (${Math.floor(Math.random() * 100)}% complete)`;
                } else if (a.status === 'idle') {
                    a.lastFinding = 'Awaiting new scan directives.';
                } else {
                    a.lastFinding = 'Scanning for unpatched vulnerabilities...';
                }
            }
        });
    }, 7000);
};
