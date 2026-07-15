import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ConfigTab from './ConfigTab';
import GalleryTab from './GalleryTab';
import StoryTab from './StoryTab';
import BanksTab from './BanksTab';
import GuestbookTab from './GuestbookTab';

export default function AdminTabs() {
  return (
    <Tabs defaultValue="config" className="w-full">
      <TabsList className="grid grid-cols-5 h-14 bg-card border border-border rounded-lg mb-8 p-1">
        <TabsTrigger value="config" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium">Pengaturan</TabsTrigger>
        <TabsTrigger value="gallery" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium">Galeri</TabsTrigger>
        <TabsTrigger value="story" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium">Kisah Cinta</TabsTrigger>
        <TabsTrigger value="banks" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium">Rekening</TabsTrigger>
        <TabsTrigger value="guestbook" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium">Buku Tamu</TabsTrigger>
      </TabsList>
      
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <TabsContent value="config" className="mt-0 outline-none"><ConfigTab /></TabsContent>
        <TabsContent value="gallery" className="mt-0 outline-none"><GalleryTab /></TabsContent>
        <TabsContent value="story" className="mt-0 outline-none"><StoryTab /></TabsContent>
        <TabsContent value="banks" className="mt-0 outline-none"><BanksTab /></TabsContent>
        <TabsContent value="guestbook" className="mt-0 outline-none"><GuestbookTab /></TabsContent>
      </div>
    </Tabs>
  );
}
