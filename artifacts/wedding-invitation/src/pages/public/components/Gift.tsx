import { BankAccount } from '@workspace/api-client-react';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Copy, CreditCard } from 'lucide-react';

export default function Gift({ banks }: { banks?: BankAccount[] }) {
  const { toast } = useToast();

  if (!banks || banks.length === 0) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Disalin!",
      description: "Nomor rekening berhasil disalin.",
    });
  };

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Tanda Kasih</h2>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Kirimkan Hadiah</p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda bermaksud memberikan tanda kasih, Anda dapat mengirimkannya melalui fitur di bawah ini:
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-6">
          {banks.map((bank, index) => (
            <FadeIn key={bank.id} delay={index * 150}>
              <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -z-10" />
                
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-6 h-6" />
                </div>
                
                <h3 className="font-bold text-lg text-foreground mb-1">{bank.bankName}</h3>
                <p className="text-2xl font-mono tracking-widest text-primary mb-2 my-4">{bank.accountNumber}</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-6">a.n. {bank.accountHolderName}</p>
                
                <Button 
                  variant="outline" 
                  className="w-full border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground group-hover:border-primary"
                  onClick={() => copyToClipboard(bank.accountNumber)}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Salin Nomor Rekening
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
