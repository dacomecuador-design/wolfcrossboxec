import { useState, useEffect } from 'react';
import { Users, Eye, ImageIcon, DollarSign, Calendar, Video, Camera, Image } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { trpc } from '@/providers/trpc';
import { SkeletonKPI, SkeletonChart, SkeletonTable, SkeletonQuickActions } from '@/components/SkeletonCard';

const actionColors: Record<string, string> = {
  login: 'bg-primary/15 text-primary',
  logout: 'bg-muted/15 text-[#a0a0a0]',
  download: 'bg-success/15 text-success',
  upload: 'bg-success/15 text-success',
  comment: 'bg-muted/15 text-[#a0a0a0]',
  create: 'bg-success/15 text-success',
  update: 'bg-primary/15 text-primary',
  delete: 'bg-destructive/15 text-destructive',
  publish: 'bg-success/15 text-success',
  unpublish: 'bg-muted/15 text-[#a0a0a0]',
};

const quickActions = [
  { icon: Image, label: 'Subir foto', to: '/admin/galeria' },
  { icon: Video, label: 'Subir video', to: '/admin/videos' },
  { icon: Calendar, label: 'Editar horarios', to: '/admin/horarios' },
  { icon: Camera, label: 'Ver camaras', to: '/admin/camaras' },
];

export default function Dashboard() {
  const { isSuperAdmin } = useAuth();

  // Fetch data from backend
  const { data: dashboardData, isLoading: statsLoading } = trpc.stats.dashboard.useQuery();
  const { data: visitsData, isLoading: visitsLoading } = trpc.stats.dailyVisits.useQuery({ days: 7 });
  const { data: activityData, isLoading: activityLoading } = trpc.stats.recentActivity.useQuery({});

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!statsLoading && !visitsLoading && !activityLoading) {
      setLoading(false);
      toast.success('Dashboard cargado', { id: 'dashboard-loaded' });
    }
  }, [statsLoading, visitsLoading, activityLoading]);

  // Build KPI data from backend
  const kpiData = dashboardData ? [
    { icon: Users, label: 'Usuarios', value: String(dashboardData.totalUsers || 0), trend: 'Registrados', trendUp: true },
    { icon: Eye, label: 'Visitas hoy', value: String(dashboardData.todayVisits || 0), trend: '+' + (dashboardData.weeklyVisits || 0) + ' esta semana', trendUp: true },
    { icon: ImageIcon, label: 'Media', value: String(dashboardData.totalMedia || 0), trend: 'Fotos y videos', trendUp: true },
    { icon: DollarSign, label: 'Membresias', value: String(dashboardData.activePlans || 0), trend: 'de ' + dashboardData.totalPlans + ' planes', trendUp: true, private: true },
  ] : [];

  // Weekly traffic from backend
  const dayLabels = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'];
  const weeklyTraffic = (visitsData || []).map((v: any, i: number) => ({
    day: dayLabels[i % 7] || v.date,
    visits: v.count || 0,
  }));

  const maxTraffic = weeklyTraffic.length > 0 ? Math.max(...weeklyTraffic.map((d: any) => d.visits)) : 1;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SkeletonKPI />
          <SkeletonKPI />
          <SkeletonKPI />
          {isSuperAdmin && <SkeletonKPI />}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3"><SkeletonChart /></div>
          {isSuperAdmin && <div className="lg:col-span-2"><SkeletonChart /></div>}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2"><SkeletonTable rows={5} /></div>
          <SkeletonQuickActions />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi: any) => {
          if (kpi.private && !isSuperAdmin) return null;
          return (
            <div key={kpi.label} className="bg-surface border border-[#2a2a2a] rounded-lg p-6 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between mb-4">
                <kpi.icon size={24} className="text-primary" />
                <span className={`text-xs ${kpi.trendUp ? 'text-success' : 'text-destructive'}`}>{kpi.trend}</span>
              </div>
              <p className="text-3xl font-black text-[#f5f5f5]">{kpi.value}</p>
              <p className="text-xs text-[#666] mt-1">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Traffic Chart */}
        <div className="lg:col-span-3 bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <h3 className="font-bold text-[#f5f5f5] mb-1">TRAFICO SEMANAL</h3>
          <p className="text-xs text-[#666] mb-6">Visitas por dia esta semana</p>
          <div className="flex items-end gap-3 h-[180px]">
            {weeklyTraffic.map((d: any, i: number) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full relative group">
                  <div
                    className="bg-primary/20 rounded-t-sm w-full transition-all hover:bg-primary/40"
                    style={{ height: `${(d.visits / maxTraffic) * 140}px` }}
                  />
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-primary font-mono opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {d.visits.toLocaleString()}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#666]">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Memberships */}
        {isSuperAdmin && (
          <div className="lg:col-span-2 bg-surface border border-[#2a2a2a] rounded-lg p-6">
            <h3 className="font-bold text-[#f5f5f5] mb-1">MEMBRESIAS</h3>
            <p className="text-xs text-[#666] mb-6">Planes disponibles</p>
            <div className="flex items-center justify-center h-[140px]">
              <div className="text-center">
                <p className="text-4xl font-black text-primary">{dashboardData?.totalPlans || 0}</p>
                <p className="text-xs text-[#666] mt-2">{dashboardData?.activePlans || 0} activos</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity Table */}
        <div className="lg:col-span-2 bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <h3 className="font-bold text-[#f5f5f5] mb-4">ACTIVIDAD RECIENTE</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-[#666] uppercase tracking-wider">
                  <th className="text-left pb-3 font-bold">Usuario</th>
                  <th className="text-left pb-3 font-bold">Accion</th>
                  <th className="text-left pb-3 font-bold">Hora</th>
                  {isSuperAdmin && <th className="text-left pb-3 font-bold">Entidad</th>}
                </tr>
              </thead>
              <tbody>
                {activityData && activityData.length > 0 ? activityData.map((a: any, i: number) => (
                  <tr key={i} className="border-t border-[#2a2a2a] hover:bg-surface-elevated transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-surface-elevated flex items-center justify-center">
                          <span className="text-xs font-bold text-primary">{(a.userName || 'A')[0]}</span>
                        </div>
                        <span className="text-sm text-[#f5f5f5]">{a.userName || 'Admin'}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${actionColors[a.action] || 'bg-muted/15 text-[#a0a0a0]'}`}>
                        {a.action}
                      </span>
                    </td>
                    <td className="py-3 text-sm text-[#a0a0a0] font-mono">{new Date(a.createdAt).toLocaleTimeString()}</td>
                    {isSuperAdmin && <td className="py-3 text-sm text-[#a0a0a0] font-mono">{a.entityType}</td>}
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={isSuperAdmin ? 4 : 3} className="py-8 text-center text-[#666]">Sin actividad reciente</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <h3 className="font-bold text-[#f5f5f5] mb-4">ACCESOS RAPIDOS</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="flex flex-col items-center justify-center gap-2 p-4 bg-surface-elevated border border-[#2a2a2a] rounded-lg hover:border-primary/50 transition-all"
              >
                <action.icon size={24} className="text-primary" />
                <span className="text-xs text-[#a0a0a0] text-center">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
