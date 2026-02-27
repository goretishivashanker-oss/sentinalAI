import { Shield, Settings as SettingsIcon, Bell, Cloud, Lock, Server, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useState } from 'react';
import { toast } from 'sonner';

const Settings = () => {
    const [autoMitigation, setAutoMitigation] = useState(true);
    const [strictMode, setStrictMode] = useState(false);
    const [notifications, setNotifications] = useState(true);

    const handleSave = () => {
        toast.success('Settings saved successfully');
    };

    return (
        <div className="min-h-screen bg-background pb-12">
            <Navbar />
            <main className="pt-24 px-6 container mx-auto max-w-4xl">
                <div className="mb-8 flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                        <SettingsIcon className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Settings & Configuration</h1>
                        <p className="text-muted-foreground mt-1">Manage SentinelAI autonomous behavior and integrations</p>
                    </div>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* Main Content Area */}
                    <div className="md:col-span-2 space-y-6">

                        {/* Autonomous Engine Sub-panel */}
                        <div className="glass rounded-xl border border-border overflow-hidden">
                            <div className="px-6 py-4 border-b border-border bg-secondary/30 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-primary" />
                                <h3 className="font-semibold text-foreground">Autonomous Engine</h3>
                            </div>
                            <div className="p-6 space-y-6">

                                <div className="flex items-center justify-between">
                                    <div className="space-y-1 pr-6">
                                        <h4 className="font-medium text-sm">Enable Auto-Mitigation</h4>
                                        <p className="text-xs text-muted-foreground">Allow AI to execute actions (firewall blocks, token revokes) without human approval based on confidence score.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={autoMitigation}
                                            onChange={(e) => setAutoMitigation(e.target.checked)}
                                        />
                                        <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-border/50">
                                    <div className="space-y-1 pr-6">
                                        <h4 className="font-medium text-sm">Strict Zero-Trust Mode</h4>
                                        <p className="text-xs text-muted-foreground">Dynamically challenge every internal request. High resource usage, maximum security posture.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={strictMode}
                                            onChange={(e) => setStrictMode(e.target.checked)}
                                        />
                                        <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-border/50">
                                    <div className="space-y-1 pr-6">
                                        <h4 className="font-medium text-sm">Push Notifications</h4>
                                        <p className="text-xs text-muted-foreground">Receive critical alerts via integrated channels (Slack, Email, PagerDuty).</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={notifications}
                                            onChange={(e) => setNotifications(e.target.checked)}
                                        />
                                        <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </div>

                            </div>
                            <div className="px-6 py-4 border-t border-border bg-secondary/10 flex justify-end">
                                <button onClick={handleSave} className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors">
                                    Save Engine Settings
                                </button>
                            </div>
                        </div>

                        {/* Integrations */}
                        <div className="glass rounded-xl border border-border overflow-hidden">
                            <div className="px-6 py-4 border-b border-border bg-secondary/30 flex items-center gap-2">
                                <Cloud className="w-4 h-4 text-primary" />
                                <h3 className="font-semibold text-foreground">Active Integrations</h3>
                            </div>
                            <div className="p-0 divide-y divide-border/50">

                                {[
                                    { name: 'Amazon Web Services (AWS)', scope: 'Organization Read/Write', icon: Cloud, active: true },
                                    { name: 'Microsoft Azure', scope: 'Subscription Read-Only', icon: Server, active: true },
                                    { name: 'Okta Identity', scope: 'User Management', icon: Lock, active: false },
                                    { name: 'Slack Alerts', scope: 'Webhook Notification', icon: Bell, active: true },
                                ].map((integration, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-6 hover:bg-secondary/20 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-lg ${integration.active ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                                                <integration.icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-sm">{integration.name}</h4>
                                                <p className="text-xs text-muted-foreground">{integration.scope}</p>
                                            </div>
                                        </div>
                                        {integration.active ? (
                                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-semibold border border-success/20">
                                                <Check className="w-3 h-3" /> Connected
                                            </span>
                                        ) : (
                                            <button className="px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-medium border border-border hover:bg-secondary/80">
                                                Connect
                                            </button>
                                        )}
                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-6">
                        {/* Info Card */}
                        <div className="p-6 rounded-xl border border-primary/20 bg-primary/5">
                            <h4 className="font-semibold text-sm mb-2 text-foreground">System Status</h4>
                            <ul className="space-y-4 text-sm mt-4">
                                <li className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Version</span>
                                    <span className="font-mono text-xs">v2.4.1-stable</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Model Core</span>
                                    <span className="font-mono text-xs">Sentinal-Omega-8</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Last Update</span>
                                    <span className="font-mono text-xs text-success">Just now</span>
                                </li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div className="p-6 rounded-xl border border-border glass text-sm">
                            <h4 className="font-semibold mb-2">Need Help?</h4>
                            <p className="text-muted-foreground text-xs leading-relaxed mb-4">
                                Review our comprehensive documentation on securely configuring the autonomous agent within your environment.
                            </p>
                            <a href="#" className="text-primary hover:underline font-medium text-xs">View Documentation &rarr;</a>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Settings;
