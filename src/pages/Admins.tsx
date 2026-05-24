import { Shield, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const admins = [
  { id: '1', name: 'Dueño WolfcrossBox', email: 'admin@wolfcrossboxec.com', role: 'superadmin', permissions: ['Usuarios', 'Contenido', 'Monetizacion', 'Configuracion'] },
  { id: '2', name: 'Coach Martin', email: 'martin@wolfcrossboxec.com', role: 'admin', permissions: ['Usuarios', 'Contenido'] },
];

export default function Admins() {
  const { isSuperAdmin } = useAuth();

  if (!isSuperAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-8 max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/15 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={32} className="text-destructive" />
          </div>
          <h2 className="text-xl font-bold text-[#f5f5f5] mb-2">ACCESO DENEGADO</h2>
          <p className="text-sm text-[#a0a0a0]">Solo el superadministrador puede gestionar otros administradores.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
        <div className="p-4 border-b border-[#2a2a2a] flex items-center gap-2">
          <Shield size={16} className="text-primary" />
          <h3 className="font-bold text-[#f5f5f5]">ADMINISTRADORES</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
              <th className="text-left p-4 font-bold">Nombre</th>
              <th className="text-left p-4 font-bold">Rol</th>
              <th className="text-left p-4 font-bold">Permisos</th>
              <th className="text-left p-4 font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.id} className="border-t border-[#2a2a2a] hover:bg-surface-elevated transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{a.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-sm text-[#f5f5f5] font-bold">{a.name}</p>
                      <p className="text-xs text-[#666]">{a.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    a.role === 'superadmin' ? 'bg-primary/15 text-primary' : 'bg-muted/15 text-[#a0a0a0]'
                  }`}>
                    {a.role}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {a.permissions.map(p => (
                      <span key={p} className="text-[10px] text-[#a0a0a0] bg-surface-elevated px-2 py-0.5 rounded border border-[#2a2a2a]">{p}</span>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <button className="text-xs text-primary hover:underline">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
