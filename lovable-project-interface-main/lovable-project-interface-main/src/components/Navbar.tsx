import { Shield, Activity, LayoutDashboard, Cpu, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', icon: Shield },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/threats', label: 'Threats', icon: Activity },
  { to: '/remediation', label: 'Remediation', icon: Cpu },
  { to: '/architecture', label: 'Architecture', icon: FileText },
  { to: '/settings', label: 'Settings', icon: Shield },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Sentinel AI Logo" className="w-10 h-10 object-cover rounded-full" />
          <span className="text-lg font-bold tracking-tight text-foreground">
            Sentinel<span className="text-primary">AI</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
            <span className="text-xs font-mono text-success">ONLINE</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
