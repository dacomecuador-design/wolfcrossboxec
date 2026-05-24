import { useState } from 'react';
import { Camera, Video, Circle, Maximize, RefreshCw } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const cameras = [
  { id: '1', name: 'Entrada Principal', status: 'online' as const },
  { id: '2', name: 'Sala de Pesas', status: 'online' as const },
  { id: '3', name: 'Zona de WODs', status: 'online' as const },
  { id: '4', name: 'Exterior', status: 'offline' as const },
];

const recordings = [
  { id: '1', date: '23 May 2026, 14:30', duration: '2:15:00', size: '1.2 GB' },
  { id: '2', date: '23 May 2026, 12:00', duration: '2:15:00', size: '1.1 GB' },
  { id: '3', date: '22 May 2026, 18:00', duration: '4:00:00', size: '2.3 GB' },
];

export default function CamerasPage() {
  const [accepted, setAccepted] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showRecordings, setShowRecordings] = useState(false);

  if (!accepted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-8 max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/15 flex items-center justify-center mx-auto mb-4">
            <Camera size={32} className="text-destructive" />
          </div>
          <h2 className="text-xl font-bold text-[#f5f5f5] mb-2">ACCESO MONITOREADO</h2>
          <p className="text-sm text-[#a0a0a0] mb-6">
            El acceso a las camaras de seguridad esta registrado. Solo personal autorizado.
          </p>
          <button
            onClick={() => setAccepted(true)}
            className="px-8 py-3 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all"
          >
            Entiendo, continuar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Camera Grid */}
      <div className={`grid gap-4 ${expanded ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        {cameras.map((cam) => (
          <div
            key={cam.id}
            className={`relative bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden cursor-pointer transition-all ${
              expanded === cam.id ? 'col-span-full aspect-video' : expanded ? 'hidden' : 'aspect-video'
            }`}
            onClick={() => setExpanded(expanded === cam.id ? null : cam.id)}
          >
            {cam.status === 'online' ? (
              <img
                src={`/assets/${['hero-bg', 'wod-1', 'wod-2', 'oly-1'][parseInt(cam.id) - 1]}.jpg`}
                alt={cam.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-surface-elevated flex items-center justify-center">
                <div className="text-center text-[#666]">
                  <Camera size={32} className="mx-auto mb-2" />
                  <p className="text-sm">Sin senal</p>
                </div>
              </div>
            )}
            {/* Overlay info */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${cam.status === 'online' ? 'bg-success animate-pulse' : 'bg-destructive'}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#f5f5f5] bg-black/50 px-2 py-0.5 rounded">
                {cam.status === 'online' ? 'EN VIVO' : 'SIN CONEXION'}
              </span>
            </div>
            <div className="absolute top-3 right-3 text-[10px] font-mono text-[#f5f5f5] bg-black/50 px-2 py-0.5 rounded">
              23/05/2026 15:42:18
            </div>
            <div className="absolute bottom-3 left-3 text-sm font-bold text-[#f5f5f5]">{cam.name}</div>
            {expanded === cam.id && (
              <button
                onClick={(e) => { e.stopPropagation(); setExpanded(null); }}
                className="absolute bottom-3 right-3 p-2 bg-black/50 rounded hover:bg-black/70 transition-colors"
              >
                <Maximize size={16} className="text-white" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between bg-surface border border-[#2a2a2a] rounded-lg p-4">
        <div className="flex items-center gap-3">
          <button className="p-2 text-[#666] hover:text-[#f5f5f5] transition-colors"><RefreshCw size={18} /></button>
          <span className="text-xs font-mono text-[#666]">1.2 MB/s</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 bg-destructive/15 text-destructive rounded text-sm font-bold hover:bg-destructive/25 transition-all">
            <Circle size={12} className="fill-destructive" /> Grabar
          </button>
          <button onClick={() => setShowRecordings(true)} className="flex items-center gap-2 px-3 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded text-sm hover:bg-surface-elevated transition-all">
            <Video size={16} /> Grabaciones
          </button>
        </div>
      </div>

      {/* Recordings Dialog */}
      <Dialog open={showRecordings} onOpenChange={setShowRecordings}>
        <DialogContent className="bg-surface border-[#2a2a2a] text-[#f5f5f5] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Grabaciones</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {recordings.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 bg-surface-elevated rounded">
                <div>
                  <p className="text-sm text-[#f5f5f5]">{r.date}</p>
                  <p className="text-xs text-[#666] font-mono">{r.duration} · {r.size}</p>
                </div>
                <button className="p-2 text-primary hover:bg-primary/10 rounded transition-all">
                  <Video size={16} />
                </button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
