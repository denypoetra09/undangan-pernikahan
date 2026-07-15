import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useGetWeddingConfig, useUpdateWeddingConfig, useRequestUploadUrl } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { resolveStorageUrl } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export default function ConfigTab() {
  const { data: config, isLoading } = useGetWeddingConfig();
  const updateMutation = useUpdateWeddingConfig();
  const requestUploadMutation = useRequestUploadUrl();
  const { toast } = useToast();
  
  const { register, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      groomName: '', groomFullName: '', groomParents: '',
      brideName: '', brideFullName: '', brideParents: '',
      openingQuote: '',
      akadDate: '', akadTime: '', akadLocationName: '', akadLocationAddress: '', akadMapsUrl: '',
      resepsiDate: '', resepsiTime: '', resepsiLocationName: '', resepsiLocationAddress: '', resepsiMapsUrl: '',
      coverPhotoUrl: '', songUrl: '',
    }
  });

  useEffect(() => {
    if (config) {
      reset({
        groomName: config.groomName || '', groomFullName: config.groomFullName || '', groomParents: config.groomParents || '',
        brideName: config.brideName || '', brideFullName: config.brideFullName || '', brideParents: config.brideParents || '',
        openingQuote: config.openingQuote || '',
        akadDate: config.akadDate || '', akadTime: config.akadTime || '', akadLocationName: config.akadLocationName || '', akadLocationAddress: config.akadLocationAddress || '', akadMapsUrl: config.akadMapsUrl || '',
        resepsiDate: config.resepsiDate || '', resepsiTime: config.resepsiTime || '', resepsiLocationName: config.resepsiLocationName || '', resepsiLocationAddress: config.resepsiLocationAddress || '', resepsiMapsUrl: config.resepsiMapsUrl || '',
        coverPhotoUrl: config.coverPhotoUrl || '', songUrl: config.songUrl || '',
      });
    }
  }, [config, reset]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: 'coverPhotoUrl' | 'songUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { uploadURL, objectPath } = await requestUploadMutation.mutateAsync({
        data: { name: file.name, size: file.size, contentType: file.type }
      });
      
      await fetch(uploadURL, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });

      setValue(fieldName, objectPath, { shouldDirty: true });
      toast({ title: "Berhasil", description: "File berhasil diunggah" });
    } catch (err) {
      toast({ title: "Gagal", description: "Gagal mengunggah file", variant: "destructive" });
    }
  };

  const onSubmit = (data: any) => {
    // Only send fields that are actually updated or we can just send everything
    updateMutation.mutate({ data }, {
      onSuccess: () => {
        toast({ title: "Tersimpan", description: "Pengaturan berhasil disimpan" });
      },
      onError: () => {
        toast({ title: "Gagal", description: "Gagal menyimpan pengaturan", variant: "destructive" });
      }
    });
  };

  if (isLoading) return <div className="py-12 text-center text-muted-foreground">Memuat pengaturan...</div>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="flex justify-between items-center pb-4 border-b border-border">
        <h2 className="text-xl font-serif text-primary">Informasi Utama</h2>
        <Button type="submit" disabled={updateMutation.isPending} className="bg-primary text-primary-foreground">
          {updateMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          Simpan Perubahan
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-bold text-lg mb-4 text-foreground">Data Mempelai Pria</h3>
          <div className="space-y-2">
            <Label>Nama Panggilan</Label>
            <Input {...register('groomName')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Nama Lengkap</Label>
            <Input {...register('groomFullName')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Nama Orang Tua</Label>
            <Input {...register('groomParents')} placeholder="Putra dari Bapak X & Ibu Y" className="bg-background" />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-lg mb-4 text-foreground">Data Mempelai Wanita</h3>
          <div className="space-y-2">
            <Label>Nama Panggilan</Label>
            <Input {...register('brideName')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Nama Lengkap</Label>
            <Input {...register('brideFullName')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Nama Orang Tua</Label>
            <Input {...register('brideParents')} placeholder="Putri dari Bapak X & Ibu Y" className="bg-background" />
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-8 grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-bold text-lg mb-4 text-foreground">Acara Akad Nikah</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input type="date" {...register('akadDate')} className="bg-background" />
            </div>
            <div className="space-y-2">
              <Label>Waktu</Label>
              <Input {...register('akadTime')} placeholder="08:00 - Selesai" className="bg-background" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Nama Tempat</Label>
            <Input {...register('akadLocationName')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Alamat Lengkap</Label>
            <Textarea {...register('akadLocationAddress')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Link Google Maps</Label>
            <Input type="url" {...register('akadMapsUrl')} className="bg-background" />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-lg mb-4 text-foreground">Acara Resepsi</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input type="date" {...register('resepsiDate')} className="bg-background" />
            </div>
            <div className="space-y-2">
              <Label>Waktu</Label>
              <Input {...register('resepsiTime')} placeholder="11:00 - 14:00" className="bg-background" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Nama Tempat</Label>
            <Input {...register('resepsiLocationName')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Alamat Lengkap</Label>
            <Textarea {...register('resepsiLocationAddress')} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Link Google Maps</Label>
            <Input type="url" {...register('resepsiMapsUrl')} className="bg-background" />
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-8 space-y-6">
        <h3 className="font-bold text-lg text-foreground">Media & Konten</h3>
        
        <div className="space-y-2">
          <Label>Kutipan Pembuka</Label>
          <Textarea {...register('openingQuote')} placeholder="Kutipan ayat atau kata mutiara..." className="bg-background min-h-[100px]" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <Label>Foto Sampul (Cover)</Label>
            <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'coverPhotoUrl')} className="bg-background" />
            {watch('coverPhotoUrl') && (
              <img src={resolveStorageUrl(watch('coverPhotoUrl'))} alt="Cover Preview" className="mt-4 rounded-md h-40 object-cover border border-border" />
            )}
          </div>
          <div className="space-y-2">
            <Label>Lagu Latar (Background Music)</Label>
            <Input type="file" accept="audio/*" onChange={(e) => handleFileUpload(e, 'songUrl')} className="bg-background" />
            {watch('songUrl') && (
              <audio controls src={resolveStorageUrl(watch('songUrl'))} className="mt-4 w-full" />
            )}
          </div>
        </div>
      </div>
      
    </form>
  );
}
