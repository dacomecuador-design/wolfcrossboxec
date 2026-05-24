import { useState } from 'react';
import { Search, Upload, Play, Grid3X3, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const videos = [
  { id: '1', thumbnail: '/assets/wod-1.jpg', title: 'WOD Intenso - 24 Mayo', duration: '12:45', category: 'WOD', views: 234, date: '24 May 2026' },
  { id: '2', thumbnail: '/assets/oly-1.jpg', title: 'Tecnica Clean & Jerk', duration: '8:30', category: 'OLY', views: 189, date: '22 May 2026' },
  { id: '3', thumbnail: '/assets/gymnastics-1.jpg', title: 'Muscle-Up Tutorial', duration: '15:20', category: 'GYMNASTICS', views: 312, date: '20 May 2026' },
  { id: '4', thumbnail: '/assets/wod-3.jpg', title: 'Box Jumps Drills', duration: '6:15', category: 'WOD', views: 156, date: '18 May 2026' },
  { id: '5', thumbnail: '/assets/community-1.jpg', title: 'Team WOD Sabado', duration: '22:10', category: 'TEAM', views: 278, date: '16 May 2026' },
  { id: '6', thumbnail: '/assets/wod-2.jpg', title: 'Deadlift Technique', duration: '10:05', category: 'OLY', views: 201, date: '14 May 2026' },
];

export default function VideosAdmin() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [previewVideo, setPreviewVideo] = useState<typeof videos[0] | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const filtered = videos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || v.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex gap-3 flex-1">
          <div className="relative flex-1 max-w-[300px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" />
            <Input placeholder="Buscar video..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-surface border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666]" />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[140px] bg-surface border-[#2a2a2a] text-[#f5f5f5]">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="WOD">WOD</SelectItem>
              <SelectItem value="OLY">OLY</SelectItem>
              <SelectItem value="GYMNASTICS">Gymnastics</SelectItem>
              <SelectItem value="TEAM">Team</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <div className="flex border border-[#2a2a2a] rounded overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-[#0a0a0a]' : 'text-[#666] hover:text-[#f5f5f5]'}`}><Grid3X3 size={16} /></button>
            <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-primary text-[#0a0a0a]' : 'text-[#666] hover:text-[#f5f5f5]'}`}><List size={16} /></button>
          </div>
          <button onClick={() => setUploadOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0a] text-sm font-bold rounded hover:bg-primary-light transition-all">
            <Upload size={16} /> Subir Video
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((video) => (
            <div key={video.id} className="group cursor-pointer" onClick={() => setPreviewVideo(video)}>
              <div className="relative aspect-video rounded-lg overflow-hidden bg-surface border border-[#2a2a2a]">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all">
                  <Play size={40} className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                </div>
                <span className="absolute bottom-2 right-2 text-[10px] font-mono text-[#f5f5f5] bg-black/70 px-2 py-0.5 rounded">{video.duration}</span>
              </div>
              <div className="mt-2">
                <h4 className="text-sm font-bold text-[#f5f5f5] group-hover:text-primary transition-colors">{video.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-accent tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded-sm">{video.category}</span>
                  <span className="text-xs text-[#666]">{video.views} reproducciones</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
                <th className="text-left p-4 font-bold">Miniatura</th>
                <th className="text-left p-4 font-bold">Titulo</th>
                <th className="text-left p-4 font-bold">Categoria</th>
                <th className="text-left p-4 font-bold">Duracion</th>
                <th className="text-left p-4 font-bold">Reproducciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-t border-[#2a2a2a] hover:bg-surface-elevated cursor-pointer" onClick={() => setPreviewVideo(v)}>
                  <td className="p-4"><img src={v.thumbnail} alt="" className="w-16 h-9 rounded object-cover" /></td>
                  <td className="p-4 text-sm text-[#f5f5f5] font-bold">{v.title}</td>
                  <td className="p-4"><span className="text-[10px] font-accent tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded-sm">{v.category}</span></td>
                  <td className="p-4 text-sm text-[#a0a0a0] font-mono">{v.duration}</td>
                  <td className="p-4 text-sm text-[#a0a0a0]">{v.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Preview Modal */}
      <Dialog open={!!previewVideo} onOpenChange={() => setPreviewVideo(null)}>
        <DialogContent className="bg-black border-none max-w-4xl p-0">
          {previewVideo && (
            <div className="relative">
              <img src={previewVideo.thumbnail} alt="" className="w-full aspect-video object-cover" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
                  <Play size={28} className="text-[#0a0a0a] ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-lg font-bold text-white">{previewVideo.title}</h3>
                <p className="text-sm text-white/70">{previewVideo.category} &middot; {previewVideo.duration} &middot; {previewVideo.views} reproducciones</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload Modal */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="bg-surface border-[#2a2a2a] text-[#f5f5f5] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Subir Video</DialogTitle>
          </DialogHeader>
          <div className="border-2 border-dashed border-[#2a2a2a] rounded-lg p-12 text-center hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
            <Upload size={48} className="mx-auto text-[#666] mb-4" />
            <p className="text-sm text-[#a0a0a0]">Arrastra videos aqui o haz clic para seleccionar</p>
            <p className="text-xs text-[#666] mt-2">MP4, MOV. Maximo 500MB.</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
