'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trash2, BookOpen, ShoppingBag, Info, Bookmark } from 'lucide-react';
import { getQuestsData, Topic } from '@/lib/quests-data';
import { shopItems, ShopItem } from '@/lib/shop-items';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type LibraryData = {
  savedTopics: string[];
  purchasedItems: string[];
};

const EmptyState = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
    <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-3xl bg-muted/50 h-64">
        <Icon className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
        <p className="text-muted-foreground mt-1">{description}</p>
    </div>
);

export default function LibraryPage() {
  const router = useRouter();
  const [libraryData, setLibraryData] = useState<LibraryData>({ savedTopics: [], purchasedItems: [] });
  const [isClient, setIsClient] = useState(false);
  const [allTopics, setAllTopics] = useState<(Topic & { unitTitle: string })[]>([]);

  useEffect(() => {
    setIsClient(true);
    const storedData = localStorage.getItem('lingolink-library');
    if (storedData) {
      setLibraryData(JSON.parse(storedData));
    }
    
    const storedCourse = localStorage.getItem('lingolink-course');
    const course = storedCourse ? JSON.parse(storedCourse) : { id: 'es' };
    const questsData = getQuestsData(course.id);
    
    const topicsWithUnits = questsData.flatMap(unit => 
        unit.topics.map(topic => ({...topic, unitTitle: `Unit ${unit.unitNumber}: ${unit.title}`}))
    );
    setAllTopics(topicsWithUnits);

  }, []);

  const savedTopicDetails = libraryData.savedTopics
      .map(topicId => allTopics.find(t => t.id === topicId))
      .filter((t): t is Topic & { unitTitle: string } => !!t);

  const purchasedItemDetails = libraryData.purchasedItems
      .map(itemId => shopItems.find(i => i.id === itemId))
      .filter((i): i is ShopItem => !!i);

  const updateLibrary = (newData: LibraryData) => {
    setLibraryData(newData);
    localStorage.setItem('lingolink-library', JSON.stringify(newData));
  };
  
  const handleDeleteTopic = (topicId: string) => {
    const newData = { ...libraryData, savedTopics: libraryData.savedTopics.filter(id => id !== topicId) };
    updateLibrary(newData);
  };
  
  const handleDeleteItem = (itemId: string) => {
    const newData = { ...libraryData, purchasedItems: libraryData.purchasedItems.filter(id => id !== itemId) };
    updateLibrary(newData);
  };

  return (
    <div className="flex flex-col h-full bg-secondary text-foreground">
       <header className="flex items-center justify-between p-4 sm:p-6 border-b bg-background">
         <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Library</h1>
        </div>
        <p className="text-sm text-muted-foreground font-medium">Your collected items & topics</p>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <Tabs defaultValue="topics" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto h-12">
            <TabsTrigger value="topics" className="h-10 text-base gap-2"><Bookmark className="w-5 h-5"/> Topics</TabsTrigger>
            <TabsTrigger value="items" className="h-10 text-base gap-2"><ShoppingBag className="w-5 h-5"/> Items</TabsTrigger>
          </TabsList>
          
          <TabsContent value="topics" className="mt-6">
            {isClient && savedTopicDetails.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in-50">
                {savedTopicDetails.map(topic => (
                  <Card key={topic.id} className="bg-card rounded-3xl shadow-sm overflow-hidden flex flex-col group">
                     <CardHeader>
                        <CardTitle className="flex justify-between items-start">
                            <span>{topic.title}</span>
                            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 opacity-50 group-hover:opacity-100" onClick={() => handleDeleteTopic(topic.id)}>
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-sm text-muted-foreground">{topic.unitTitle}</p>
                    </CardContent>
                    <div className="p-4 pt-0">
                      <Button className="w-full rounded-xl" onClick={() => router.push(`/quests/${topic.id}`)}>
                        <BookOpen className="w-4 h-4 mr-2" /> Start Lesson
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
                <EmptyState
                    icon={Bookmark}
                    title="No Saved Topics"
                    description="Save topics from the Quests page to review them later."
                />
            )}
          </TabsContent>
          
          <TabsContent value="items" className="mt-6">
             {isClient && purchasedItemDetails.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in-50">
                {purchasedItemDetails.map(item => {
                    const placeholderImage = PlaceHolderImages.find(img => img.id === item.imageId);
                    return (
                        <Card key={item.id} className="flex flex-col overflow-hidden bg-card rounded-3xl shadow-sm group">
                            <CardHeader className="p-0 relative">
                                {placeholderImage && (
                                    <div className="aspect-video relative">
                                        <Image
                                            src={placeholderImage.imageUrl}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={placeholderImage.imageHint}
                                        />
                                    </div>
                                )}
                                <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleDeleteItem(item.id)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </CardHeader>
                            <CardContent className="flex-1 p-4">
                                <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                                <p className="text-sm text-muted-foreground h-10">{item.description}</p>
                            </CardContent>
                            <div className="p-4 pt-0 flex justify-between items-center">
                                <span className="font-bold text-primary">{item.price} XP</span>
                                <Button variant="outline" size="sm" className="rounded-full" disabled>
                                    <Info className="w-4 h-4 mr-2" />
                                    Owned
                                </Button>
                            </div>
                        </Card>
                    );
                })}
              </div>
            ) : (
                <EmptyState
                    icon={ShoppingBag}
                    title="No Purchased Items"
                    description="Items you buy from the Shop will appear here."
                />
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
