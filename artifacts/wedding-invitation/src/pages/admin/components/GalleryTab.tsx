import { useState } from 'react';
import { useListGalleryPhotos, useCreateGalleryPhoto, useDeleteGalleryPhoto, useRequestUploadUrl } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { resolveStorageUrl } from '@/lib/utils';
import { Trash2, Loader2, ImagePlus } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListGalleryPhotosQueryKey } from '@workspace/api-client-react';

export default function GalleryTab() {
  const { data: photos, isLoading } = useListGalleryPhotos();
  const createMutation = useCreateGalleryPhoto();
  const deleteMutation = useDeleteGalleryPhoto();
  const requestUploadMutation = useRequestUploadUrl();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const { uploadURL, objectPath } = await requestUploadMutation.mutateAsync({
        data: { name: file.name, size: file.size, contentType: file.type }
      });
      
      await fetch(uploadURL, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });

      await createMutation.mutateAsync({
        data: { objectPath, sortOrder: (photos?.length || 0) + 1 }
      });

      queryClient.invalidateQueries({ queryKey: getListGalleryPhotosQueryKey() });
      toast({ title: "Berhasil", description: "Foto ditambahkan ke galeri" });
    } catch (err) {
      toast({ title: "Gagal", description: "Gagal mengunggah foto", variant: "destructive" });
    } finally {
      setIsUploading(false);
      // reset file input
      e.target.value = '';
    }
  };

  const handleDelete = (id: number) => {
    if (!confirm('Hapus foto ini?')) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListGalleryPhotosQueryKey() });
        toast({ title: "Berhasil", description: "Foto dihapus" });
      }
    });
  };

  if (isLoading) return <div className="py-12 text-center text-muted-foreground">Memuat galeri...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-border">
        <h2 className="text-xl font-serif text-primary">Galeri Foto</h2>
        <div className="relative">
          <Input 
            type="file" 
            accept="image/*" 
            onChange={handleFileUpload} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={isUploading}
          />
          <Button disabled={isUploading} className="bg-primary text-primary-foreground pointer-events-none">
            {isUploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <ImagePlus className="w-4 h-4 mr-2" />}
            Tambah Foto
          </Button>
        </div>
      </div>

      {!photos?.length ? (
        <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
          <p className="text-muted-foreground">Belum ada foto di galeri</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="relative group rounded-lg overflow-hidden border border-border aspect-[3/4] bg-muted">
              <img 
                src={resolveStorageUrl(photo.objectPath)} 
                alt="Gallery" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button 
                  variant="destructive" 
                  size="icon" 
                  onClick={() => handleDelete(photo.id)}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
