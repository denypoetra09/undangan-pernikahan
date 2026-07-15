import { useState } from 'react';
import { useListLoveStoryItems, useCreateLoveStoryItem, useDeleteLoveStoryItem } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Plus } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListLoveStoryItemsQueryKey } from '@workspace/api-client-react';

export default function StoryTab() {
  const { data: stories, isLoading } = useListLoveStoryItems();
  const createMutation = useCreateLoveStoryItem();
  const deleteMutation = useDeleteLoveStoryItem();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({ title: '', storyDate: '', description: '' });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    createMutation.mutate({ 
      data: { ...formData, sortOrder: (stories?.length || 0) + 1 } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListLoveStoryItemsQueryKey() });
        setFormData({ title: '', storyDate: '', description: '' });
        toast({ title: "Berhasil", description: "Kisah ditambahkan" });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (!confirm('Hapus kisah ini?')) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListLoveStoryItemsQueryKey() });
        toast({ title: "Berhasil", description: "Kisah dihapus" });
      }
    });
  };

  if (isLoading) return <div className="py-12 text-center text-muted-foreground">Memuat...</div>;

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-border">
        <h2 className="text-xl font-serif text-primary">Perjalanan Kisah Cinta</h2>
      </div>

      <div className="grid md:grid-cols-[1fr_2fr] gap-8">
        <form onSubmit={handleCreate} className="space-y-4 bg-muted/30 p-6 rounded-xl border border-border h-fit">
          <h3 className="font-bold text-lg mb-4">Tambah Baru</h3>
          <div className="space-y-2">
            <Label>Judul (contoh: Pertama Bertemu)</Label>
            <Input 
              value={formData.title} 
              onChange={e => setFormData({ ...formData, title: e.target.value })} 
              className="bg-background"
              required 
            />
          </div>
          <div className="space-y-2">
            <Label>Waktu (contoh: Januari 2020)</Label>
            <Input 
              value={formData.storyDate} 
              onChange={e => setFormData({ ...formData, storyDate: e.target.value })} 
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label>Cerita Singkat</Label>
            <Textarea 
              value={formData.description} 
              onChange={e => setFormData({ ...formData, description: e.target.value })} 
              className="bg-background min-h-[100px]"
              required 
            />
          </div>
          <Button type="submit" disabled={createMutation.isPending} className="w-full bg-primary">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Kisah
          </Button>
        </form>

        <div className="space-y-4">
          {!stories?.length ? (
            <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
              <p className="text-muted-foreground">Belum ada kisah cinta yang ditambahkan</p>
            </div>
          ) : (
            stories.map((story) => (
              <div key={story.id} className="relative p-6 bg-background border border-border rounded-xl shadow-sm flex flex-col gap-2 group">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-4 right-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive hover:bg-destructive/10"
                  onClick={() => handleDelete(story.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <div className="text-sm font-medium text-primary bg-primary/10 w-fit px-3 py-1 rounded-full">
                  {story.storyDate || 'Suatu hari...'}
                </div>
                <h4 className="font-bold text-lg text-foreground font-serif">{story.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{story.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
