import { useState } from 'react';
import { useListBankAccounts, useCreateBankAccount, useDeleteBankAccount } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Plus, CreditCard } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListBankAccountsQueryKey } from '@workspace/api-client-react';

export default function BanksTab() {
  const { data: banks, isLoading } = useListBankAccounts();
  const createMutation = useCreateBankAccount();
  const deleteMutation = useDeleteBankAccount();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({ bankName: '', accountNumber: '', accountHolderName: '' });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bankName || !formData.accountNumber || !formData.accountHolderName) return;

    createMutation.mutate({ 
      data: { ...formData, sortOrder: (banks?.length || 0) + 1 } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListBankAccountsQueryKey() });
        setFormData({ bankName: '', accountNumber: '', accountHolderName: '' });
        toast({ title: "Berhasil", description: "Rekening ditambahkan" });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (!confirm('Hapus rekening ini?')) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListBankAccountsQueryKey() });
        toast({ title: "Berhasil", description: "Rekening dihapus" });
      }
    });
  };

  if (isLoading) return <div className="py-12 text-center text-muted-foreground">Memuat...</div>;

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-border">
        <h2 className="text-xl font-serif text-primary">Rekening Digital (Angpao)</h2>
        <p className="text-sm text-muted-foreground mt-1">Tambahkan informasi rekening untuk penerimaan hadiah digital dari tamu.</p>
      </div>

      <div className="grid md:grid-cols-[1fr_2fr] gap-8">
        <form onSubmit={handleCreate} className="space-y-4 bg-muted/30 p-6 rounded-xl border border-border h-fit">
          <h3 className="font-bold text-lg mb-4">Tambah Rekening</h3>
          <div className="space-y-2">
            <Label>Nama Bank / E-Wallet</Label>
            <Input 
              value={formData.bankName} 
              onChange={e => setFormData({ ...formData, bankName: e.target.value })} 
              className="bg-background"
              placeholder="BCA / Mandiri / GoPay"
              required 
            />
          </div>
          <div className="space-y-2">
            <Label>Nomor Rekening</Label>
            <Input 
              value={formData.accountNumber} 
              onChange={e => setFormData({ ...formData, accountNumber: e.target.value })} 
              className="bg-background"
              required 
            />
          </div>
          <div className="space-y-2">
            <Label>Nama Pemilik Rekening</Label>
            <Input 
              value={formData.accountHolderName} 
              onChange={e => setFormData({ ...formData, accountHolderName: e.target.value })} 
              className="bg-background"
              required 
            />
          </div>
          <Button type="submit" disabled={createMutation.isPending} className="w-full bg-primary">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Rekening
          </Button>
        </form>

        <div className="grid sm:grid-cols-2 gap-4 h-fit">
          {!banks?.length ? (
            <div className="col-span-full py-12 text-center border-2 border-dashed border-border rounded-xl">
              <p className="text-muted-foreground">Belum ada rekening yang ditambahkan</p>
            </div>
          ) : (
            banks.map((bank) => (
              <div key={bank.id} className="relative p-6 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-xl shadow-sm flex flex-col gap-1 group">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-2 right-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                  onClick={() => handleDelete(bank.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <div className="flex items-center gap-2 mb-2 text-primary font-serif font-bold text-lg">
                  <CreditCard className="w-5 h-5" />
                  {bank.bankName}
                </div>
                <div className="text-2xl font-mono tracking-wider text-foreground mb-1">{bank.accountNumber}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">a.n. {bank.accountHolderName}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
