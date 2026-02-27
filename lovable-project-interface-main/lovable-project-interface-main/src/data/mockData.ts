export interface ThreatAlert {
  id: string;
  timestamp: string;
  type: string;
  source: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'investigating' | 'mitigated' | 'resolved';
  description: string;
  riskScore: number;
  cve?: string;
  affectedResource?: string;
  mitreTactic?: string;
  originDatabase?: string;
  sourceDomain?: string;
  attackerCompany?: string;
  sourceServer?: string;
}

export interface RemediationAction {
  id: string;
  type: 'token_revocation' | 'credential_rotation' | 'ip_blocking' | 'firewall_update';
  label: string;
  description: string;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  alertId: string;
  executedAt?: string;
}

export const threatAlerts: ThreatAlert[] = [
  { id: 'ALT-FE01', timestamp: '2026-02-27T05:32:11Z', type: 'Brute Force Authentication', source: '45.33.32.156', severity: 'critical', status: 'active', description: 'Multiple failed SSH login attempts detected from known malicious IP block', riskScore: 94, mitreTactic: 'Credential Access', affectedResource: 'jumpbox-bastion-01' },
  { id: 'ALT-DB42', timestamp: '2026-02-27T05:28:03Z', type: 'Data Exfiltration', source: 'ec2-i-0a1b2c3d', severity: 'high', status: 'investigating', description: 'Unusual outbound data transfer (2.4GB) to unknown external endpoint located in RU', riskScore: 88, mitreTactic: 'Exfiltration', affectedResource: 'db-replica-us-east-1' },
  { id: 'ALT-IAM9', timestamp: '2026-02-27T05:25:47Z', type: 'Privilege Escalation', source: 'user:dev_temp_12', severity: 'high', status: 'mitigated', description: 'Attempted to attach AdministratorAccess policy to unauthorized assumed role', riskScore: 82, mitreTactic: 'Privilege Escalation', affectedResource: 'arn:aws:iam::123:role/dev_temp_12' },
  { id: 'ALT-WL88', timestamp: '2026-02-27T05:20:19Z', type: 'Suspicious Login', source: '103.21.244.0', severity: 'medium', status: 'investigating', description: 'Impossible travel: Login from Tokyo 45 minutes after login from New York', riskScore: 56, mitreTactic: 'Initial Access', affectedResource: 'sso-portal-main' },
  { id: 'ALT-NET3', timestamp: '2026-02-27T05:15:33Z', type: 'Network Discovery', source: '192.168.1.105', severity: 'medium', status: 'resolved', description: 'Sequential horizontal port scanning detected across multiple internal subnets', riskScore: 45, mitreTactic: 'Discovery', affectedResource: 'vpc-internal-net' },
  { id: 'ALT-S3V1', timestamp: '2026-02-27T05:10:08Z', type: 'Zero-Day Exploit', source: 's3://upload-bucket', severity: 'critical', status: 'active', description: 'Payload matching Log4Shell variant detected in incoming web traffic', riskScore: 99, cve: 'CVE-2021-44228', mitreTactic: 'Execution', affectedResource: 'api-gateway-prod' },
  { id: 'ALT-APIG', timestamp: '2026-02-27T05:05:42Z', type: 'DDoS Attempt', source: '185.15.2.x (Botnet)', severity: 'low', status: 'resolved', description: 'Volumetric traffic spike mitigated automatically by WAF rate limiting', riskScore: 22, mitreTactic: 'Impact', affectedResource: 'frontend-alb-01' },
  { id: 'ALT-CFG5', timestamp: '2026-02-27T04:58:15Z', type: 'Configuration Drift', source: 'sg-0x4f2a', severity: 'medium', status: 'mitigated', description: 'Security group rule modified to allow 0.0.0.0/0 on port 22 outside of change window', riskScore: 61, mitreTactic: 'Defense Evasion', affectedResource: 'sg-public-web' },
];

export const remediationActions: RemediationAction[] = [
  { id: 'REM-001', type: 'ip_blocking', label: 'Block IP 45.33.32.156', description: 'Add to deny list across all security groups', status: 'completed', alertId: 'ALT-001', executedAt: '2026-02-27T05:32:45Z' },
  { id: 'REM-002', type: 'token_revocation', label: 'Revoke Access Tokens', description: 'Revoke all active sessions for compromised instance', status: 'executing', alertId: 'ALT-002' },
  { id: 'REM-003', type: 'credential_rotation', label: 'Rotate IAM Credentials', description: 'Generate new access keys for admin_temp user', status: 'completed', alertId: 'ALT-003', executedAt: '2026-02-27T05:26:12Z' },
  { id: 'REM-004', type: 'firewall_update', label: 'Update Firewall Rules', description: 'Block outbound traffic to suspicious endpoints', status: 'pending', alertId: 'ALT-006' },
];

export const dashboardStats = {
  totalAlerts: 1247,
  criticalThreats: 23,
  mitigated: 1189,
  avgResponseTime: '4.2s',
  activeAgents: 12,
  cloudServices: 47,
};
