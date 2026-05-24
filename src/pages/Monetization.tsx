import { useState } from 'react';
import { DollarSign, TrendingUp, Eye, MousePointer, Lock, Pencil } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { trpc } from '@/providers/trpc';
import { toast } from 'sonner';

const adUnits = [
  { id: '1', name: 'Banner Hero', type: 'banner', status: true, impressions: 45200, clicks: 890, ctr: 1.97, revenue: 542.30 },
  { id: '2', name: 'Sidebar Galeria', type: 'banner', status: true, impressions: 32100, clicks: 520, ctr: 1.62, revenue: 312.50 },
  { id: '3', name: 'Popunder Horarios', type: 'popunder', status: false, impressions: 15400, clicks: 310, ctr: 2.01, revenue: 198.20 },
  { id: '4', name: 'Nativo Comunidad', type: 'native', status: true, impressions: 28900, clicks: 610, ctr: 2.11, revenue: 421.80 },
  { id: '5', name: 'Video Pre-roll', type: 'video', status: true, impressions: 12300, clicks: 180, ctr: 1.46, revenue: 245.60 },
];

export default function Monetization() {
  const utils = trpc.useUtils();
  const { data: memberships, isLoading: membLoading } = trpc.membership.list.useQuery();
  const updateMutation = trpc.membership.update.useMutation({
    onSuccess: () => { utils.membership.list.invalidate(); toast.success('Plan actualizado'); setEditPlan(null); },
    onError: (e) => toast.error(e.message),
  });

  const [adList, setAdList] = useState(adUnits);
  const [simulator, setSimulator] = useState({ visits: 100000, pages: 3, cpm: 2.5 });
  const [editPlan, setEditPlan] = useState<any>(null);
  const [planForm, setPlanForm] = useState({ name: '', currentPrice: '', promoPrice: '', isPopular: false, isActive: true });

  const totalRevenue = adList.reduce((s, a) => s + a.revenue, 0);
  const totalImpressions = adList.reduce((s, a) => s + a.impressions, 0);
  const avgCTR = (adList.reduce((s, a) => s + a.ctr, 0) / adList.length).toFixed(2);
  const estimatedRevenue = (simulator.visits * simulator.pages * simulator.cpm) / 1000;

  const toggleAd = (id: string) => {
    setAdList(prev => prev.map(a => a.id === id ? { ...a, status: !a.status } : a));
  };

  const openEditPlan = (plan: any) => {
    setEditPlan(plan);
    setPlanForm({
      name: plan.name,
      currentPrice: String(plan.currentPrice),
      promoPrice: plan.promoPrice ? String(plan.promoPrice) : '',
      isPopular: plan.isPopular,
      isActive: plan.isActive,
    });
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPlan) return;
    updateMutation.mutate({
      id: editPlan.id,
      name: planForm.name,
      currentPrice: planForm.currentPrice,
      promoPrice: planForm.promoPrice || undefined,
      isPopular: planForm.isPopular,
      isActive: planForm.isActive,
    });
  };

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <DollarSign size={24} className="text-primary" />
            <span className="text-xs text-success">+15%</span>
          </div>
          <p className="text-3xl font-black text-[#f5f5f5]">${(totalRevenue).toFixed(0)}</p>
          <p className="text-xs text-[#666] mt-1">Ingresos ads del mes</p>
        </div>
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp size={24} className="text-primary" />
            <span className="text-xs text-success">+3%</span>
          </div>
          <p className="text-3xl font-black text-[#f5f5f5]">{memberships?.length || 0}</p>
          <p className="text-xs text-[#666] mt-1">Planes de membresia</p>
        </div>
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Eye size={24} className="text-primary" />
            <span className="text-xs text-success">+8%</span>
          </div>
          <p className="text-3xl font-black text-[#f5f5f5]">{(totalImpressions).toLocaleString()}</p>
          <p className="text-xs text-[#666] mt-1">Impresiones</p>
        </div>
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <MousePointer size={24} className="text-primary" />
            <span className="text-xs text-destructive">-0.2%</span>
          </div>
          <p className="text-3xl font-black text-[#f5f5f5]">{avgCTR}%</p>
          <p className="text-xs text-[#666] mt-1">CTR Promedio</p>
        </div>
      </div>

      {/* Membership Plans */}
      <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
        <div className="p-6 border-b border-[#2a2a2a] flex items-center justify-between">
          <h3 className="font-bold text-[#f5f5f5]">PLANES DE MEMBRESIA</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
                <th className="text-left p-4 font-bold">Nombre</th>
                <th className="text-left p-4 font-bold">Duracion</th>
                <th className="text-left p-4 font-bold">Precio</th>
                <th className="text-left p-4 font-bold">Promo</th>
                <th className="text-left p-4 font-bold">Popular</th>
                <th className="text-left p-4 font-bold">Activo</th>
                <th className="text-left p-4 font-bold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {membLoading ? (
                <tr><td colSpan={7} className="p-8 text-center text-[#666]">Cargando...</td></tr>
              ) : (memberships || []).length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-[#666]">No hay planes</td></tr>
              ) : (
                (memberships || []).map((plan: any) => (
                  <tr key={plan.id} className="border-t border-[#2a2a2a] hover:bg-surface-elevated transition-colors">
                    <td className="p-4 text-sm text-[#f5f5f5] font-bold">{plan.name}</td>
                    <td className="p-4"><span className="text-[10px] font-accent tracking-wider uppercase text-primary bg-primary/15 px-2 py-0.5 rounded-sm">{plan.duration}</span></td>
                    <td className="p-4 text-sm text-primary font-mono font-bold">${plan.currentPrice}</td>
                    <td className="p-4 text-sm text-success font-mono">{plan.promoPrice ? '$' + plan.promoPrice : '-'}</td>
                    <td className="p-4">{plan.isPopular && <span className="text-[10px] bg-success/20 text-success px-2 py-0.5 rounded">SI</span>}</td>
                    <td className="p-4"><span className={`text-[10px] px-2 py-0.5 rounded ${plan.isActive ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'}`}>{plan.isActive ? 'SI' : 'NO'}</span></td>
                    <td className="p-4">
                      <button onClick={() => openEditPlan(plan)} className="text-primary hover:text-primary-light mr-2"><Pencil size={14} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ad Units Table */}
      <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
        <div className="p-6 border-b border-[#2a2a2a] flex items-center justify-between">
          <h3 className="font-bold text-[#f5f5f5]">UNIDADES DE ANUNCIOS</h3>
          <Lock size={14} className="text-[#666]" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
                <th className="text-left p-4 font-bold">Nombre</th>
                <th className="text-left p-4 font-bold">Tipo</th>
                <th className="text-left p-4 font-bold">Estado</th>
                <th className="text-left p-4 font-bold">Impresiones</th>
                <th className="text-left p-4 font-bold">Clicks</th>
                <th className="text-left p-4 font-bold">CTR</th>
                <th className="text-left p-4 font-bold">Ingresos</th>
              </tr>
            </thead>
            <tbody>
              {adList.map((ad) => (
                <tr key={ad.id} className="border-t border-[#2a2a2a] hover:bg-surface-elevated transition-colors">
                  <td className="p-4 text-sm text-[#f5f5f5] font-bold">{ad.name}</td>
                  <td className="p-4"><span className="text-[10px] font-accent tracking-wider uppercase text-primary bg-primary/15 px-2 py-0.5 rounded-sm">{ad.type}</span></td>
                  <td className="p-4"><Switch checked={ad.status} onCheckedChange={() => toggleAd(ad.id)} /></td>
                  <td className="p-4 text-sm text-[#a0a0a0] font-mono">{ad.impressions.toLocaleString()}</td>
                  <td className="p-4 text-sm text-[#a0a0a0] font-mono">{ad.clicks.toLocaleString()}</td>
                  <td className="p-4 text-sm text-[#a0a0a0] font-mono">{ad.ctr}%</td>
                  <td className="p-4 text-sm text-primary font-mono font-bold">${ad.revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simulator */}
      <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
        <h3 className="font-bold text-[#f5f5f5] mb-6">SIMULADOR DE INGRESOS</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-xs text-[#666] mb-2 block">Visitas mensuales: {simulator.visits.toLocaleString()}</label>
            <input type="range" min="10000" max="1000000" step="10000" value={simulator.visits} onChange={e => setSimulator(s => ({ ...s, visits: Number(e.target.value) }))} className="w-full accent-primary" />
          </div>
          <div>
            <label className="text-xs text-[#666] mb-2 block">Paginas por visita: {simulator.pages}</label>
            <input type="range" min="1" max="10" step="1" value={simulator.pages} onChange={e => setSimulator(s => ({ ...s, pages: Number(e.target.value) }))} className="w-full accent-primary" />
          </div>
          <div>
            <label className="text-xs text-[#666] mb-2 block">CPM estimado: ${simulator.cpm}</label>
            <input type="range" min="1" max="10" step="0.5" value={simulator.cpm} onChange={e => setSimulator(s => ({ ...s, cpm: Number(e.target.value) }))} className="w-full accent-primary" />
          </div>
        </div>
        <div className="mt-6 p-4 bg-primary/10 rounded-lg text-center">
          <p className="text-sm text-[#a0a0a0]">Ingreso estimado mensual</p>
          <p className="text-3xl font-black text-primary">${estimatedRevenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Edit Plan Dialog */}
      <Dialog open={!!editPlan} onOpenChange={() => setEditPlan(null)}>
        <DialogContent className="bg-surface border-[#2a2a2a] text-[#f5f5f5] max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Editar Plan</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSavePlan} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Nombre</label>
              <Input value={planForm.name} onChange={e => setPlanForm({ ...planForm, name: e.target.value })} className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Precio</label>
                <Input value={planForm.currentPrice} onChange={e => setPlanForm({ ...planForm, currentPrice: e.target.value })} className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Precio promo</label>
                <Input value={planForm.promoPrice} onChange={e => setPlanForm({ ...planForm, promoPrice: e.target.value })} placeholder="Opcional" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
              </div>
            </div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm text-[#a0a0a0]">
                <input type="checkbox" checked={planForm.isPopular} onChange={e => setPlanForm({ ...planForm, isPopular: e.target.checked })} className="accent-primary" />
                Popular
              </label>
              <label className="flex items-center gap-2 text-sm text-[#a0a0a0]">
                <input type="checkbox" checked={planForm.isActive} onChange={e => setPlanForm({ ...planForm, isActive: e.target.checked })} className="accent-primary" />
                Activo
              </label>
            </div>
            <button type="submit" disabled={updateMutation.isPending} className="w-full py-3 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all disabled:opacity-50">
              {updateMutation.isPending ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
