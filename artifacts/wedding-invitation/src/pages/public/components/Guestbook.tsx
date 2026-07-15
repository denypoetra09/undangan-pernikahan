import { useState } from 'react';
import { useListGuestbookEntries, useCreateGuestbookEntry, GuestbookEntryInputAttendance } from '@workspace/api-client-react';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { getListGuestbookEntriesQueryKey, getGetGuestbookSummaryQueryKey } from '@workspace/api-client-react';
import { CheckCircle, Users } from 'lucide-react';

export default function Guestbook() {
  const { data: entries } = useListGuestbookEntries();
  const createMutation = useCreateGuestbookEntry();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    guestName: '',
    attendance: 'hadir' as GuestbookEntryInputAttendance,
    guestCount: 1,
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName) return;

    createMutation.mutate({ data: formData }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListGuestbookEntriesQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetGuestbookSummaryQueryKey() });
        setFormData({ guestName: '', attendance: 'hadir', guestCount: 1, message: '' });
        toast({ title: "Terima Kasih", description: "Pesan Anda telah terkirim." });
      },
      onError: () => {
        toast({ title: "Gagal", description: "Gagal mengirim pesan.", variant: "destructive" });
      }
    });
  };

  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Buku Tamu</h2>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Kirimkan Doa & Restu</p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12">
          <FadeIn direction="right">
            <div className="bg-background border border-primary/20 rounded-2xl p-8 shadow-sm">
              <h3 className="font-serif text-2xl font-bold mb-6 text-foreground">RSVP & Ucapan</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label>Nama Lengkap</Label>
                  <Input 
                    value={formData.guestName}
                    onChange={e => setFormData({ ...formData, guestName: e.target.value })}
                    required
                    className="bg-card"
                    placeholder="Nama Anda"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label>Konfirmasi Kehadiran</Label>
                  <RadioGroup 
                    value={formData.attendance}
                    onValueChange={(v) => setFormData({ ...formData, attendance: v as any })}
                    className="flex flex-col space-y-1"
                  >
                    <div className="flex items-center space-x-2 bg-card p-3 rounded-lg border border-border">
                      <RadioGroupItem value="hadir" id="r1" />
                      <Label htmlFor="r1" className="cursor-pointer flex-1 font-medium">Hadir</Label>
                    </div>
                    <div className="flex items-center space-x-2 bg-card p-3 rounded-lg border border-border">
                      <RadioGroupItem value="tidak_hadir" id="r2" />
                      <Label htmlFor="r2" className="cursor-pointer flex-1 font-medium">Tidak Hadir</Label>
                    </div>
                    <div className="flex items-center space-x-2 bg-card p-3 rounded-lg border border-border">
                      <RadioGroupItem value="ragu" id="r3" />
                      <Label htmlFor="r3" className="cursor-pointer flex-1 font-medium">Masih Ragu</Label>
                    </div>
                  </RadioGroup>
                </div>

                {formData.attendance === 'hadir' && (
                  <div className="space-y-2">
                    <Label>Jumlah Tamu</Label>
                    <Input 
                      type="number" 
                      min="1" 
                      max="10"
                      value={formData.guestCount}
                      onChange={e => setFormData({ ...formData, guestCount: parseInt(e.target.value) || 1 })}
                      required
                      className="bg-card"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Pesan & Doa (Opsional)</Label>
                  <Textarea 
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="bg-card min-h-[120px]"
                    placeholder="Tuliskan ucapan selamat atau doa restu..."
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={createMutation.isPending}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg font-medium tracking-wide shadow-md"
                >
                  Kirim Pesan
                </Button>
              </form>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="bg-background border border-border rounded-2xl p-8 h-[600px] flex flex-col shadow-sm">
              <h3 className="font-serif text-2xl font-bold mb-6 text-foreground flex justify-between items-center">
                <span>Ucapan Teman & Kerabat</span>
                <span className="text-sm font-sans font-normal text-muted-foreground bg-muted px-3 py-1 rounded-full">
                  {entries?.length || 0} Pesan
                </span>
              </h3>
              
              <div className="flex-1 overflow-y-auto pr-4 space-y-4 custom-scrollbar">
                {!entries?.length ? (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    Belum ada ucapan.
                  </div>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-foreground">{entry.guestName}</span>
                        {entry.attendance === 'hadir' && (
                          <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                        )}
                        {entry.attendance === 'hadir' && (
                          <span className="text-xs flex items-center gap-1 text-muted-foreground ml-auto bg-muted px-2 py-0.5 rounded-full">
                            <Users className="w-3 h-3" /> {entry.guestCount}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {entry.message || <span className="italic opacity-50">Tanpa pesan</span>}
                      </p>
                      <p className="text-[10px] text-muted-foreground/50">
                        {new Date(entry.createdAt).toLocaleDateString('id-ID', { dateStyle: 'medium' })}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: hsl(var(--primary)/0.5); }
      `}} />
    </section>
  );
}
