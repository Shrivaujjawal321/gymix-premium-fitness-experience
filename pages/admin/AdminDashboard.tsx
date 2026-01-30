import React, { useState, useEffect } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  DollarSign,
  TrendingUp,
  CreditCard,
  Dumbbell,
  UserCog,
  Clock,
  ArrowRight,
  Receipt,
} from 'lucide-react';
import StatsCard from '../../components/admin/StatsCard';
import AlertCard from '../../components/admin/AlertCard';
import { dashboardApi } from '../../services/api';

interface DashboardData {
  members: {
    total: number;
    active: number;
    inactive: number;
    expired: number;
    newToday: number;
    newThisMonth: number;
  };
  revenue: {
    today: number;
    thisMonth: number;
    total: number;
  };
  expiringMemberships: Array<{
    id: string;
    memberId: string;
    memberName: string;
    memberNumber: string;
    email: string;
    planName: string;
    endDate: string;
    daysRemaining: number;
  }>;
  recentPayments: Array<{
    id: string;
    memberName: string;
    memberNumber: string;
    amount: number;
    paymentMethod: string;
    paymentDate: string;
  }>;
  staff: { total: number; active: number };
  trainers: { total: number; active: number };
  planStats: Array<{
    id: string;
    name: string;
    price: number;
    activeMembers: number;
  }>;
}

interface AdminDashboardProps {
  onNavigateToMembers?: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateToMembers }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        const response = await dashboardApi.getSummary();
        setData(response);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#F97316]/20 border-t-[#F97316] rounded-full animate-spin" />
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-red-500 text-lg font-bold mb-2">Error</p>
          <p className="text-gray-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-[#F97316] text-black rounded-lg font-bold text-sm uppercase"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Members"
          value={data.members.total}
          icon={Users}
          subtitle={`${data.members.newThisMonth} new this month`}
          variant="primary"
        />
        <StatsCard
          title="Active Members"
          value={data.members.active}
          icon={UserCheck}
          trend={{ value: 12, isPositive: true }}
          variant="success"
        />
        <StatsCard
          title="Expired Members"
          value={data.members.expired}
          icon={UserX}
          variant="danger"
        />
        <StatsCard
          title="Today's Revenue"
          value={formatCurrency(data.revenue.today)}
          icon={DollarSign}
          subtitle={`${formatCurrency(data.revenue.thisMonth)} this month`}
        />
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Monthly Revenue"
          value={formatCurrency(data.revenue.thisMonth)}
          icon={TrendingUp}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(data.revenue.total)}
          icon={CreditCard}
        />
        <StatsCard
          title="Active Trainers"
          value={`${data.trainers.active}/${data.trainers.total}`}
          icon={Dumbbell}
        />
        <StatsCard
          title="Active Staff"
          value={`${data.staff.active}/${data.staff.total}`}
          icon={UserCog}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expiring Memberships Alert */}
        <div className="lg:col-span-2">
          <AlertCard
            title="Expiring Soon"
            members={data.expiringMemberships}
            onViewAll={onNavigateToMembers}
            onViewMember={(id) => console.log('View member:', id)}
          />

          {/* Plan Statistics */}
          <div className="mt-6 bg-[#1A1A1A] rounded-2xl border border-white/5 overflow-hidden">
            <div className="p-5 border-b border-white/5">
              <h3 className="text-white font-bold">Membership Plans</h3>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                Active members by plan
              </p>
            </div>
            <div className="p-5 space-y-4">
              {data.planStats.map((plan) => (
                <div key={plan.id} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-bold text-sm">{plan.name}</span>
                      <span className="text-gray-400 text-sm">
                        {plan.activeMembers} members
                      </span>
                    </div>
                    <div className="h-2 bg-[#0D0D0D] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#F97316] to-[#fb923c] rounded-full transition-all"
                        style={{
                          width: `${Math.min(
                            (plan.activeMembers / (data.members.active || 1)) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[#F97316] font-bold">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-gray-500 text-xs">/mo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-[#1A1A1A] rounded-2xl border border-white/5 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <div>
              <h3 className="text-white font-bold">Recent Payments</h3>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                Latest transactions
              </p>
            </div>
            <Receipt size={20} className="text-[#F97316]" />
          </div>
          <div className="divide-y divide-white/5">
            {data.recentPayments.length === 0 ? (
              <div className="p-5 text-center">
                <p className="text-gray-500 text-sm">No recent payments</p>
              </div>
            ) : (
              data.recentPayments.map((payment) => (
                <div key={payment.id} className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-white font-bold text-sm">{payment.memberName}</p>
                    <p className="text-[#F97316] font-bold">
                      {formatCurrency(payment.amount)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-500 text-xs">{payment.memberNumber}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 text-xs">{payment.paymentMethod}</span>
                      <span className="text-gray-600">-</span>
                      <span className="text-gray-500 text-xs">
                        {new Date(payment.paymentDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t border-white/5">
            <button className="w-full text-center text-[#F97316] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1 hover:gap-2 transition-all">
              View All Payments <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-[#1A1A1A] rounded-2xl border border-white/5 p-6">
        <h3 className="text-white font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-[#0D0D0D] rounded-xl border border-white/5 hover:border-[#F97316]/30 transition-all group">
            <Users size={24} className="text-[#F97316] mb-2" />
            <p className="text-white font-bold text-sm group-hover:text-[#F97316] transition-colors">
              Add Member
            </p>
          </button>
          <button className="p-4 bg-[#0D0D0D] rounded-xl border border-white/5 hover:border-[#F97316]/30 transition-all group">
            <Receipt size={24} className="text-[#F97316] mb-2" />
            <p className="text-white font-bold text-sm group-hover:text-[#F97316] transition-colors">
              New Payment
            </p>
          </button>
          <button className="p-4 bg-[#0D0D0D] rounded-xl border border-white/5 hover:border-[#F97316]/30 transition-all group">
            <CreditCard size={24} className="text-[#F97316] mb-2" />
            <p className="text-white font-bold text-sm group-hover:text-[#F97316] transition-colors">
              Add Plan
            </p>
          </button>
          <button className="p-4 bg-[#0D0D0D] rounded-xl border border-white/5 hover:border-[#F97316]/30 transition-all group">
            <Dumbbell size={24} className="text-[#F97316] mb-2" />
            <p className="text-white font-bold text-sm group-hover:text-[#F97316] transition-colors">
              Add Trainer
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
