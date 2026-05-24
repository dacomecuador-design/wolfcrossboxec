import { useState } from 'react';
import { Plus, ChevronLeft, ChevronRight, Clock, Trash2, Pencil } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/providers/trpc';
import { toast } from 'sonner';

const DAYS = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
const DAY_MAP = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const DAY_SHORT = ['LUN', 'MAR', 'MIE', 'JUE', 'VIE', 'SAB'];
const HOURS = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

const CLASS_COLORS: Record<string, string> = {
  'CrossFit': 'bg-primary/80',
  'Open Box': 'bg-success/60',
  'Weightlifting': 'bg-orange-700/80',
  'Gymnastics': 'bg-purple-700/80',
  'Mobility': 'bg-teal-700/80',
  'Team WOD': 'bg-red-700/80',
  'Crosstraining': 'bg-primary/80',
};

export default function HorariosAdmin() {
  const utils = trpc.useUtils();
  const { data: schedules, isLoading } = trpc.schedule.list.useQuery();
  const createMutation = trpc.schedule.create.useMutation({
    onSuccess: () => { utils.schedule.list.invalidate(); toast.success('Clase creada'); setShowAdd(false); },
    onError: (e) => toast.error(e.message),
  });
  const updateMutation = trpc.schedule.update.useMutation({
    onSuccess: () => { utils.schedule.list.invalidate(); toast.success('Clase actualizada'); setShowAdd(false); },
    onError: (e) => toast.error(e.message),
  });
  const deleteMutation = trpc.schedule.delete.useMutation({
    onSuccess: () => { utils.schedule.list.invalidate(); toast.success('Clase eliminada'); },
    onError: (e) => toast.error(e.message),
  });

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{day: string, hour: string} | null>(null);
  const [formData, setFormData] = useState({
    dayOfWeek: 'monday',
    startTime: '07:00',
    endTime: '08:00',
    classType: 'CrossFit',
    trainer: 'Coach',
    capacity: 20,
    notes: '',
  });

  // Build schedule map from database data
  const scheduleMap: Record<string, any> = {};
  if (schedules) {
    schedules.forEach((s: any) => {
      const dayIdx = DAY_MAP.indexOf(s.dayOfWeek);
      if (dayIdx >= 0) {
        scheduleMap[`${dayIdx}-${s.startTime}`] = s;
      }
    });
  }

  const openCreate = (day?: string, hour?: string) => {
    setEditingId(null);
    setFormData({
      dayOfWeek: day ? DAY_MAP[DAYS.indexOf(day)] || 'monday' : 'monday',
      startTime: hour || '07:00',
      endTime: hour ? String(parseInt(hour.split(':')[0]) + 1).padStart(2, '0') + ':00' : '08:00',
      classType: 'CrossFit',
      trainer: 'Coach',
      capacity: 20,
      notes: '',
    });
    if (day && hour) setSelectedSlot({ day, hour });
    else setSelectedSlot(null);
    setShowAdd(true);
  };

  const openEdit = (schedule: any) => {
    setEditingId(schedule.id);
    setFormData({
      dayOfWeek: schedule.dayOfWeek,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      classType: schedule.classType,
      trainer: schedule.trainer || 'Coach',
      capacity: schedule.capacity || 20,
      notes: schedule.notes || '',
    });
    const dayIdx = DAY_MAP.indexOf(schedule.dayOfWeek);
    setSelectedSlot(dayIdx >= 0 ? { day: DAYS[dayIdx], hour: schedule.startTime } : null);
    setShowAdd(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...formData, dayOfWeek: formData.dayOfWeek as any };
    if (editingId) {
      updateMutation.mutate({ id: editingId, ...data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleDelete = () => {
    if (editingId && confirm('Eliminar esta clase?')) {
      deleteMutation.mutate({ id: editingId });
      setShowAdd(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="p-1.5 text-[#666] hover:text-[#f5f5f5] transition-colors"><ChevronLeft size={18} /></button>
          <span className="text-sm font-bold text-[#f5f5f5]">Horarios Semanales</span>
          <button className="p-1.5 text-[#666] hover:text-[#f5f5f5] transition-colors"><ChevronRight size={18} /></button>
        </div>
        <button onClick={() => openCreate()} className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0a] text-sm font-bold rounded hover:bg-primary-light transition-all">
          <Plus size={16} /> Agregar Clase
        </button>
      </div>

      {isLoading ? (
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-12 text-center text-[#666]">Cargando horarios...</div>
      ) : (
        /* Schedule Grid */
        <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Header */}
            <div className="grid grid-cols-7 gap-px bg-[#2a2a2a]">
              <div className="bg-surface-elevated p-3 text-xs font-bold text-[#666] uppercase tracking-wider text-center">Hora</div>
              {DAY_SHORT.map((d) => (
                <div key={d} className="bg-surface-elevated p-3 text-xs font-bold text-[#a0a0a0] uppercase tracking-wider text-center">{d}</div>
              ))}
            </div>
            {/* Rows */}
            {HOURS.map((hour) => (
              <div key={hour} className="grid grid-cols-7 gap-px bg-[#2a2a2a]">
                <div className="bg-surface p-3 text-xs font-mono text-[#666] flex items-center justify-center">{hour}</div>
                {Array.from({ length: 6 }, (_, d) => {
                  const schedule = scheduleMap[`${d}-${hour}`];
                  return (
                    <div
                      key={d}
                      className="bg-surface p-1 min-h-[60px] cursor-pointer hover:bg-surface-elevated transition-colors relative"
                      onClick={() => schedule ? openEdit(schedule) : openCreate(DAYS[d], hour)}
                    >
                      {schedule && (
                        <div className={`h-full rounded p-2 text-[10px] font-bold text-white ${CLASS_COLORS[schedule.classType] || 'bg-primary/80'}`}>
                          <div className="flex items-center justify-between mb-0.5">
                            <div className="flex items-center gap-1">
                              <Clock size={10} />
                              <span className="font-mono">{schedule.startTime}</span>
                            </div>
                            <div className="flex gap-1">
                              <Pencil size={9} className="opacity-50 hover:opacity-100" onClick={(e) => { e.stopPropagation(); openEdit(schedule); }} />
                              <Trash2 size={9} className="opacity-50 hover:opacity-100 text-red-300" onClick={(e) => { e.stopPropagation(); if (confirm('Eliminar?')) deleteMutation.mutate({ id: schedule.id }); }} />
                            </div>
                          </div>
                          <div>{schedule.classType}</div>
                          <div className="opacity-75">{schedule.trainer}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Class Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="bg-surface border-[#2a2a2a] text-[#f5f5f5] max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {editingId ? 'Editar Clase' : (selectedSlot ? `Agregar Clase - ${selectedSlot.day} ${selectedSlot.hour}` : 'Agregar Clase')}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Dia</label>
              <Select value={formData.dayOfWeek} onValueChange={(v) => setFormData({ ...formData, dayOfWeek: v })}>
                <SelectTrigger className="bg-background border-[#2a2a2a] text-[#f5f5f5]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DAY_MAP.map((d, i) => <SelectItem key={d} value={d}>{DAYS[i]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Tipo de clase</label>
              <Select value={formData.classType} onValueChange={(v) => setFormData({ ...formData, classType: v })}>
                <SelectTrigger className="bg-background border-[#2a2a2a] text-[#f5f5f5]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(CLASS_COLORS).map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Hora inicio</label>
                <Input type="time" value={formData.startTime} onChange={(e) => setFormData({ ...formData, startTime: e.target.value })} className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Hora fin</label>
                <Input type="time" value={formData.endTime} onChange={(e) => setFormData({ ...formData, endTime: e.target.value })} className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Entrenador</label>
                <Input value={formData.trainer} onChange={(e) => setFormData({ ...formData, trainer: e.target.value })} placeholder="Coach" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Capacidad</label>
                <Input type="number" value={formData.capacity} onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 20 })} className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Notas</label>
              <Input value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} placeholder="Notas opcionales" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={createMutation.isPending || updateMutation.isPending} className="flex-1 py-3 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all disabled:opacity-50">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              {editingId && (
                <button type="button" onClick={handleDelete} disabled={deleteMutation.isPending} className="px-4 py-3 bg-destructive text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-destructive/80 transition-all disabled:opacity-50">
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
