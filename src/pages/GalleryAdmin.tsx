import { useState } from 'react';
import { Search, Upload, Grid3X3, List, Eye, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { trpc } from '@/providers/trpc';
import { toast } from 'sonner';

export default function GalleryAdmin() {
  const utils = trpc.useUtils();
  const { data: categories } = trpc.media.categories.useQuery();
  const { data: items, isLoading } = trpc.media.items.useQuery({ categoryId: undefined, type: undefined });
  const deleteMutation = trpc.media.deleteItem.useMutation({
    onSuccess: () => { utils.media.items.invalidate(); toast.success('Item eliminado'); },
    onError: (e) => toast.error(e.message),
  });

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    type: 'image' as 'image' | 'video',
    url: '',
    categoryId: '',
  });

  const createItemMutation = trpc.media.createItem.useMutation({
    onSuccess: () => { utils.media.items.invalidate(); toast.success('Item creado'); setUploadOpen(false); setUploadForm({ title: '', description: '', type: 'image', url: '', categoryId: '' }); },
    onError: (e) => toast.error(e.message),
  });

  const filtered = (items || []).filter((item: any) => {
    const matchesSearch = item.title?.toLowerCase().includes(search.toLowerCase()) ||
                         item.description?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || String(item.categoryId) === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.title || !uploadForm.url) {
      toast.error('Titulo y URL son requeridos');
      return;
    }
    createItemMutation.mutate({
      ...uploadForm,
      categoryId: uploadForm.categoryId ? parseInt(uploadForm.categoryId) : undefined,
    });
  };

  // Map categories for display
  const catMap: Record<string, string> = {};
  (categories || []).forEach((c: any) => { catMap[String(c.id)] = c.name; });
  const catSlugs: Record<string, string> = {};
  (categories || []).forEach((c: any) => { catSlugs[String(c.id)] = c.slug; });

  const getCategoryLabel = (item: any) => {
    if (!item.categoryId) return 'SIN CATEGORIA';
    const cat = (categories || []).find((c: any) => c.id === item.categoryId);
    return cat ? cat.name.toUpperCase() : 'SIN CATEGORIA';
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex gap-3 flex-1">
          <div className="relative flex-1 max-w-[300px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" />
            <Input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-surface border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666]" />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[140px] bg-surface border-[#2a2a2a] text-[#f5f5f5]">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {(categories || []).map((c: any) => (
                <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <div className="flex border border-[#2a2a2a] rounded overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-[#0a0a0a]' : 'text-[#666] hover:text-[#f5f5f5]'}`}><Grid3X3 size={16} /></button>
            <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-primary text-[#0a0a0a]' : 'text-[#666] hover:text-[#f5f5f5]'}`}><List size={16} /></button>
          </div>
          <button onClick={() => setUploadOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0a] text-sm font-bold rounded hover:bg-primary-light transition-all">
            <Upload size={16} /> Agregar
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-12 text-center text-[#666]">Cargando...</div>
      ) : (
        <>
          {/* Grid View */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((item: any) => (
                <div key={item.id} className="group relative aspect-square rounded overflow-hidden bg-surface border border-[#2a2a2a] cursor-pointer" onClick={() => setPreviewImage(item.url)}>
                  {item.type === 'video' ? (
                    <video src={item.url} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 gap-4">
                    <Eye size={24} className="text-white" />
                    <Trash2 size={20} className="text-red-400 hover:text-red-300" onClick={(e) => { e.stopPropagation(); if (confirm('Eliminar?')) deleteMutation.mutate({ id: item.id }); }} />
                  </div>
                  <span className="absolute top-2 left-2 text-[10px] font-accent tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded-sm">
                    {getCategoryLabel(item)}
                  </span>
                  <span className="absolute bottom-2 right-2 text-[10px] font-mono text-[#f5f5f5]">{item.type === 'video' ? 'VIDEO' : 'FOTO'}</span>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-12 text-[#666]">No hay items multimedia. Agrega uno nuevo.</div>
              )}
            </div>
          ) : (
            /* List View */
            <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
                    <th className="text-left p-4 font-bold">Titulo</th>
                    <th className="text-left p-4 font-bold">Categoria</th>
                    <th className="text-left p-4 font-bold">Tipo</th>
                    <th className="text-left p-4 font-bold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item: any) => (
                    <tr key={item.id} className="border-t border-[#2a2a2a] hover:bg-surface-elevated cursor-pointer" onClick={() => setPreviewImage(item.url)}>
                      <td className="p-4 text-sm text-[#f5f5f5]">{item.title}</td>
                      <td className="p-4"><span className="text-[10px] font-accent tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded-sm">{getCategoryLabel(item)}</span></td>
                      <td className="p-4 text-sm text-[#a0a0a0] font-mono uppercase">{item.type}</td>
                      <td className="p-4">
                        <button onClick={(e) => { e.stopPropagation(); if (confirm('Eliminar?')) deleteMutation.mutate({ id: item.id }); }} className="text-red-400 hover:text-red-300">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={4} className="p-12 text-center text-[#666]">No hay items multimedia.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* Preview Modal */}
      <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
        <DialogContent className="bg-black border-none max-w-4xl p-0">
          {previewImage && <img src={previewImage} alt="" className="w-full max-h-[80vh] object-contain" />}
        </DialogContent>
      </Dialog>

      {/* Upload Modal */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="bg-surface border-[#2a2a2a] text-[#f5f5f5] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Agregar Multimedia</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreateItem} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Titulo</label>
              <Input value={uploadForm.title} onChange={e => setUploadForm({ ...uploadForm, title: e.target.value })} placeholder="Titulo del item" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Descripcion</label>
              <Input value={uploadForm.description} onChange={e => setUploadForm({ ...uploadForm, description: e.target.value })} placeholder="Descripcion opcional" className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Tipo</label>
              <Select value={uploadForm.type} onValueChange={(v: any) => setUploadForm({ ...uploadForm, type: v })}>
                <SelectTrigger className="bg-background border-[#2a2a2a] text-[#f5f5f5]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="image">Imagen</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">URL</label>
              <Input value={uploadForm.url} onChange={e => setUploadForm({ ...uploadForm, url: e.target.value })} placeholder="https://..." className="bg-background border-[#2a2a2a] text-[#f5f5f5]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#a0a0a0] uppercase block mb-1">Categoria</label>
              <Select value={uploadForm.categoryId} onValueChange={(v) => setUploadForm({ ...uploadForm, categoryId: v })}>
                <SelectTrigger className="bg-background border-[#2a2a2a] text-[#f5f5f5]"><SelectValue placeholder="Seleccionar categoria" /></SelectTrigger>
                <SelectContent>
                  {(categories || []).map((c: any) => (
                    <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <button type="submit" disabled={createItemMutation.isPending} className="w-full py-3 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all disabled:opacity-50">
              {createItemMutation.isPending ? 'Guardando...' : 'Guardar'}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
