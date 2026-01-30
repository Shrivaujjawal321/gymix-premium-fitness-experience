import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

const variantStyles = {
  default: {
    bg: 'bg-[#1A1A1A]',
    iconBg: 'bg-[#0D0D0D]',
    iconColor: 'text-[#F97316]',
    border: 'border-white/5 hover:border-white/10',
  },
  primary: {
    bg: 'bg-gradient-to-br from-[#F97316] to-[#fb923c]',
    iconBg: 'bg-black/20',
    iconColor: 'text-black',
    border: 'border-transparent',
  },
  success: {
    bg: 'bg-[#1A1A1A]',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
    border: 'border-emerald-500/20 hover:border-emerald-500/40',
  },
  warning: {
    bg: 'bg-[#1A1A1A]',
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-500',
    border: 'border-amber-500/20 hover:border-amber-500/40',
  },
  danger: {
    bg: 'bg-[#1A1A1A]',
    iconBg: 'bg-red-500/10',
    iconColor: 'text-red-500',
    border: 'border-red-500/20 hover:border-red-500/40',
  },
};

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  variant = 'default',
}) => {
  const styles = variantStyles[variant];
  const isPrimary = variant === 'primary';

  return (
    <div
      className={`${styles.bg} rounded-2xl p-6 border ${styles.border} transition-all shadow-xl`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-xl ${styles.iconBg} flex items-center justify-center`}
        >
          <Icon size={24} className={styles.iconColor} />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
              trend.isPositive
                ? 'bg-emerald-500/10 text-emerald-500'
                : 'bg-red-500/10 text-red-500'
            }`}
          >
            {trend.isPositive ? (
              <TrendingUp size={14} />
            ) : (
              <TrendingDown size={14} />
            )}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>

      <div>
        <p
          className={`text-xs font-black uppercase tracking-widest mb-1 ${
            isPrimary ? 'text-black/60' : 'text-gray-500'
          }`}
        >
          {title}
        </p>
        <p
          className={`text-3xl font-black ${
            isPrimary ? 'text-black' : 'text-white'
          }`}
        >
          {value}
        </p>
        {subtitle && (
          <p
            className={`text-xs font-medium mt-1 ${
              isPrimary ? 'text-black/60' : 'text-gray-500'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
