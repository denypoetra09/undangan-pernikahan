import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useGetAdminSession, useAdminLogout } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import AdminTabs from './components/AdminTabs';

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { data: session, isLoading } = useGetAdminSession();
  const logoutMutation = useAdminLogout();

  useEffect(() => {
    if (!isLoading && (!session || !session.authenticated)) {
      setLocation('/admin/login');
    }
  }, [session, isLoading, setLocation]);

  if (isLoading || !session?.authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-muted-foreground font-serif">Memuat...</p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        setLocation('/admin/login');
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-serif text-primary font-bold">Admin Panel</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => window.open('/', '_blank')} className="border-primary/20 text-primary hover:bg-primary/10">
              Lihat Undangan
            </Button>
            <Button variant="ghost" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
              <LogOut className="w-4 h-4 mr-2" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AdminTabs />
      </main>
    </div>
  );
}
