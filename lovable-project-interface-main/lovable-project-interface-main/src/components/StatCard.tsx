import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
  variant?: 'default' | 'critical' | 'success' | 'warning';
}

const variantStyles = {
  default: 'border-border',
  critical: 'border-critical/30 glow-danger',
  success: 'border-success/30 glow-success',
  warning: 'border-warning/30 glow-warning',
};

const iconVariant = {
  default: 'text-primary bg-primary/10',
  critical: 'text-critical bg-critical/10',
  success: 'text-success bg-success/10',
  warning: 'text-warning bg-warning/10',
};

const StatCard = ({ icon: Icon, label, value, trend, variant = 'default' }: StatCardProps) => (
  <div className={`glass rounded-xl p-6 border ${variantStyles[variant]} transition-all hover:scale-[1.02]`}>
    <div className="flex items-center justify-between mb-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconVariant[variant]}`}>
        <Icon className="w-5 h-5" />
      </div>
      {trend && <span className="text-xs font-mono text-success">{trend}</span>}
    </div>
    <p className="text-3xl font-bold font-mono text-foreground">{value}</p>
    <p className="text-sm text-muted-foreground mt-1">{label}</p>
  </div>
);

export default StatCard;
