import { useState } from 'react';
import { Save, Bell, Globe, Palette, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl">
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-surface border border-[#2a2a2a]">
          <TabsTrigger value="general" className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"><Globe size={14} className="mr-2" /> General</TabsTrigger>
          <TabsTrigger value="appearance" className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"><Palette size={14} className="mr-2" /> Apariencia</TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"><Bell size={14} className="mr-2" /> Notificaciones</TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"><Shield size={14} className="mr-2" /> Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-[#f5f5f5] mb-4">Informacion General</h3>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Nombre del box</label>
              <Input defaultValue="WolfcrossBox" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Direccion</label>
              <Textarea defaultValue="Duran, Cdla. El Recreo, Ecuador" rows={2} className="bg-background border-[#2a2a2a] text-[#f5f5f5] resize-none" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Telefono</label>
              <Input defaultValue="+593 96 858 6950" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Email</label>
              <Input defaultValue="info@wolfcrossboxec.com" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-[#f5f5f5] mb-4">Apariencia</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f5f5f5]">Color primario</span>
              <input type="color" defaultValue="#ff6b00" className="w-8 h-8 rounded cursor-pointer" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f5f5f5]">Animaciones de scroll</span>
              <Switch defaultChecked />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-[#f5f5f5] mb-4">Notificaciones</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f5f5f5]">Notificar nuevo registro</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f5f5f5]">Notificar contacto</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f5f5f5]">Reporte semanal</span>
              <Switch />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-[#f5f5f5] mb-4">Seguridad</h3>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Contrasena actual</label>
              <Input type="password" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Nueva contrasena</label>
              <Input type="password" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-[#f5f5f5]">Autenticacion de dos factores</span>
              <Switch />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Save button */}
      <div className="mt-6 flex items-center gap-4">
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all">
          <Save size={16} /> Guardar Cambios
        </button>
        {saved && <span className="text-sm text-success">Cambios guardados correctamente!</span>}
      </div>
    </div>
  );
}
