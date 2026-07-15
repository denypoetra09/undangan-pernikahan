import { useListGuestbookEntries, useGetGuestbookSummary, useDeleteGuestbookEntry } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Users, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListGuestbookEntriesQueryKey, getGetGuestbookSummaryQueryKey } from '@workspace/api-client-react';

export default function GuestbookTab() {
  const { data: entries, isLoading: loadingEntries } = useListGuestbookEntries();
  const { data: summary, isLoading: loadingSummary } = useGetGuestbookSummary();
  const deleteMutation = useDeleteGuestbookEntry();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handleDelete = (id: number) => {
    if (!confirm('Hapus ucapan ini?')) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListGuestbookEntriesQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetGuestbookSummaryQueryKey() });
        toast({ title: "Berhasil", description: "Ucapan dihapus" });
      }
    });
  };

  const getAttendanceIcon = (status: string) => {
    switch(status) {
      case 'hadir': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'tidak_hadir': return <XCircle className="w-4 h-4 text-destructive" />;
      case 'ragu': return <HelpCircle className="w-4 h-4 text-yellow-600" />;
      default: return null;
    }
  };

  const getAttendanceText = (status: string) => {
    switch(status) {
      case 'hadir': return 'Hadir';
      case 'tidak_hadir': return 'Tidak Hadir';
      case 'ragu': return 'Masih Ragu';
      default: return status;
    }
  };

  if (loadingEntries || loadingSummary) return <div className="py-12 text-center text-muted-foreground">Memuat...</div>;

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-border">
        <h2 className="text-xl font-serif text-primary">Buku Tamu & RSVP</h2>
      </div>

      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-muted/30 border border-border rounded-xl">
            <p className="text-sm text-muted-foreground mb-1">Total Ucapan</p>
            <p className="text-3xl font-bold text-foreground">{summary.totalEntries}</p>
          </div>
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
            <p className="text-sm text-green-700 dark:text-green-400 mb-1">Pasti Hadir (Tamu)</p>
            <p className="text-3xl font-bold text-green-700 dark:text-green-400">{summary.totalGuestsHadir}</p>
            <p className="text-xs text-green-600/70 mt-1">Dari {summary.hadirCount} rombongan</p>
          </div>
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl">
            <p className="text-sm text-destructive mb-1">Tidak Hadir</p>
            <p className="text-3xl font-bold text-destructive">{summary.tidakHadirCount}</p>
          </div>
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
            <p className="text-sm text-yellow-700 dark:text-yellow-400 mb-1">Masih Ragu</p>
            <p className="text-3xl font-bold text-yellow-700 dark:text-yellow-400">{summary.raguCount}</p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Daftar Ucapan</h3>
        {!entries?.length ? (
          <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
            <p className="text-muted-foreground">Belum ada ucapan dari tamu</p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div key={entry.id} className="p-4 bg-background border border-border rounded-xl shadow-sm flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-bold text-foreground">{entry.guestName}</h4>
                    <div className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full bg-muted">
                      {getAttendanceIcon(entry.attendance)}
                      <span>{getAttendanceText(entry.attendance)}</span>
                    </div>
                    {entry.attendance === 'hadir' && (
                      <div className="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        <Users className="w-3 h-3" />
                        <span>{entry.guestCount} orang</span>
                      </div>
                    )}
                  </div>
                  {entry.message ? (
                    <p className="text-muted-foreground text-sm leading-relaxed">{entry.message}</p>
                  ) : (
                    <p className="text-muted-foreground/50 text-sm italic">Tanpa pesan</p>
                  )}
                  <p className="text-xs text-muted-foreground/60 mt-3">
                    {new Date(entry.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
                  </p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleDelete(entry.id)}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-1 -mr-1"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
