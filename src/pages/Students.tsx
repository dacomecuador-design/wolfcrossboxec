import { useState } from 'react';
import { Search, Download, Plus, Edit, Eye, Ban } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const students = [
  { id: '1', name: 'Martin Lopez', email: 'martin@email.com', status: 'active' as const, registered: '15 Ene 2025', lastAccess: 'Hace 2 horas', contentViewed: 45 },
  { id: '2', name: 'Lucia Garcia', email: 'lucia@email.com', status: 'active' as const, registered: '22 Feb 2025', lastAccess: 'Hace 15 min', contentViewed: 78 },
  { id: '3', name: 'Jeremias Torres', email: 'jere@email.com', status: 'active' as const, registered: '10 Mar 2025', lastAccess: 'Hace 1 hora', contentViewed: 32 },
  { id: '4', name: 'Milagros Diaz', email: 'mili@email.com', status: 'inactive' as const, registered: '5 Abr 2025', lastAccess: 'Hace 3 dias', contentViewed: 12 },
  { id: '5', name: 'Sofia Martinez', email: 'sofia@email.com', status: 'active' as const, registered: '18 Abr 2025', lastAccess: 'Hace 30 min', contentViewed: 56 },
  { id: '6', name: 'Bruno Fernandez', email: 'bruno@email.com', status: 'suspended' as const, registered: '1 May 2025', lastAccess: 'Hace 1 semana', contentViewed: 8 },
  { id: '7', name: 'Camila Ruiz', email: 'camila@email.com', status: 'active' as const, registered: '12 May 2025', lastAccess: 'Ayer', contentViewed: 23 },
  { id: '8', name: 'Diego Sosa', email: 'diego@email.com', status: 'active' as const, registered: '20 May 2025', lastAccess: 'Hoy', contentViewed: 67 },
];

const statusColors: Record<string, string> = {
  active: 'bg-success/15 text-success',
  inactive: 'bg-muted/15 text-[#a0a0a0]',
  suspended: 'bg-destructive/15 text-destructive',
};

export default function Students() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<typeof students[0] | null>(null);

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex gap-3 flex-1">
          <div className="relative flex-1 max-w-[300px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" />
            <Input placeholder="Buscar alumno..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-surface border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666]" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] bg-surface border-[#2a2a2a] text-[#f5f5f5]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Activos</SelectItem>
              <SelectItem value="inactive">Inactivos</SelectItem>
              <SelectItem value="suspended">Suspendidos</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] text-sm text-[#a0a0a0] rounded hover:bg-surface-elevated transition-all">
            <Download size={16} /> Exportar CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0a] text-sm font-bold rounded hover:bg-primary-light transition-all">
            <Plus size={16} /> Agregar
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
                <th className="text-left p-4 font-bold">Nombre</th>
                <th className="text-left p-4 font-bold">Estado</th>
                <th className="text-left p-4 font-bold">Registro</th>
                <th className="text-left p-4 font-bold">Ultimo acceso</th>
                <th className="text-left p-4 font-bold">Contenido</th>
                <th className="text-left p-4 font-bold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-t border-[#2a2a2a] hover:bg-surface-elevated transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-primary">{s.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-sm text-[#f5f5f5] font-bold">{s.name}</p>
                        <p className="text-xs text-[#666]">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${statusColors[s.status]}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-[#a0a0a0] font-mono">{s.registered}</td>
                  <td className="p-4 text-sm text-[#a0a0a0]">{s.lastAccess}</td>
                  <td className="p-4 text-sm text-[#a0a0a0]">{s.contentViewed}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedStudent(s)} className="p-1.5 text-[#666] hover:text-primary transition-colors"><Eye size={16} /></button>
                      <button className="p-1.5 text-[#666] hover:text-primary transition-colors"><Edit size={16} /></button>
                      <button className="p-1.5 text-[#666] hover:text-destructive transition-colors"><Ban size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-[#666]">
        <p>Mostrando 1-{filtered.length} de {filtered.length} alumnos</p>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-[#2a2a2a] rounded hover:bg-surface-elevated text-[#a0a0a0]">&lt;</button>
          <button className="px-3 py-1 bg-primary text-[#0a0a0a] rounded font-bold">1</button>
          <button className="px-3 py-1 border border-[#2a2a2a] rounded hover:bg-surface-elevated text-[#a0a0a0]">&gt;</button>
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
        <DialogContent className="bg-surface border-[#2a2a2a] text-[#f5f5f5] max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">{selectedStudent?.name}</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-surface-elevated flex items-center justify-center">
                  <span className="text-2xl font-black text-primary">{selectedStudent.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm text-[#a0a0a0]">{selectedStudent.email}</p>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded mt-1 inline-block ${statusColors[selectedStudent.status]}`}>
                    {selectedStudent.status}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-[#666] text-xs">Registro</p>
                  <p className="text-[#f5f5f5] font-mono">{selectedStudent.registered}</p>
                </div>
                <div>
                  <p className="text-[#666] text-xs">Ultimo acceso</p>
                  <p className="text-[#f5f5f5]">{selectedStudent.lastAccess}</p>
                </div>
                <div>
                  <p className="text-[#666] text-xs">Contenido visto</p>
                  <p className="text-[#f5f5f5]">{selectedStudent.contentViewed} items</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
