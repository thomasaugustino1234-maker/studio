'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ShoppingCart, Sparkles, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { shopItems, ShopItem } from '@/lib/shop-items';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const ShopItemSkeleton = () => (
  <Card className="flex flex-col overflow-hidden bg-card rounded-3xl shadow-sm">
    <CardHeader className="p-0">
      <div className="aspect-video relative bg-muted" />
    </CardHeader>
    <CardContent className="flex-1 p-4 space-y-2">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </CardContent>
    <CardFooter className="p-4 flex justify-between items-center bg-secondary/50">
      <Skeleton className="h-6 w-1/4" />
      <Skeleton className="h-9 w-[76px] rounded-full" />
    </CardFooter>
  </Card>
);

export default function ShopPage() {
  const [userXp, setUserXp] = useState(2500);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState<string[]>([]);
  const [purchaseAnimationId, setPurchaseAnimationId] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
    const storedLibrary = localStorage.getItem('lingolink-library');
    if (storedLibrary) {
      setPurchasedItems(JSON.parse(storedLibrary).purchasedItems || []);
    }
  }, []);

  const handlePurchase = (item: ShopItem) => {
    if (userXp >= item.price) {
      setUserXp(userXp - item.price);
      
      const storedLibrary = localStorage.getItem('lingolink-library');
      const libraryData = storedLibrary ? JSON.parse(storedLibrary) : { savedTopics: [], purchasedItems: [] };
      
      if (!libraryData.purchasedItems.includes(item.id)) {
        const newPurchasedItems = [...libraryData.purchasedItems, item.id];
        setPurchasedItems(newPurchasedItems);
        localStorage.setItem('lingolink-library', JSON.stringify({ ...libraryData, purchasedItems: newPurchasedItems }));
      }

      setPurchaseAnimationId(item.id);
      setTimeout(() => {
        setPurchaseAnimationId(null);
      }, 1500);

      toast({
        title: 'Purchase Successful!',
        description: `You've bought "${item.name}". It has been added to your library.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Not enough XP!',
        description: `You need ${item.price - userXp} more XP to buy "${item.name}".`,
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-secondary text-foreground">
       <header className="flex items-center justify-between p-4 sm:p-6 border-b bg-background">
         <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Shop</h1>
        </div>
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <span>{userXp.toLocaleString()} XP</span>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {!isClient
            ? Array.from({ length: 12 }).map((_, index) => <ShopItemSkeleton key={index} />)
            : shopItems.map((item) => {
                const placeholderImage = PlaceHolderImages.find(img => img.id === item.imageId);
                const canAfford = userXp >= item.price;
                const isPurchased = purchasedItems.includes(item.id);

                return (
                  <Card key={item.id} className={cn(
                      "flex flex-col overflow-hidden bg-card rounded-3xl shadow-sm transition-all", 
                      isPurchased && "opacity-70",
                      purchaseAnimationId === item.id && 'animate-shop-glow'
                    )}>
                    <CardHeader className="p-0">
                      {placeholderImage && (
                        <div className="aspect-video relative">
                           <Image
                            src={placeholderImage.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                            data-ai-hint={placeholderImage.imageHint}
                          />
                           {isPurchased && (
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <div className="flex items-center gap-2 text-white font-bold p-2 bg-black/50 rounded-lg">
                                        <Check className="w-5 h-5"/>
                                        <span>Owned</span>
                                    </div>
                                </div>
                            )}
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="flex-1 p-4">
                      <h3 className="text-lg font-bold mb-2">{item.name}</h3>
                      <p className="text-sm text-muted-foreground h-10">{item.description}</p>
                    </CardContent>
                    <CardFooter className="p-4 flex justify-between items-center bg-secondary/50">
                      <div className="flex items-center gap-2 font-bold text-primary">
                        <Sparkles className="w-5 h-5 text-yellow-500" />
                        <span>{item.price.toLocaleString()}</span>
                      </div>
                      <Button
                        onClick={() => handlePurchase(item)}
                        disabled={!canAfford || isPurchased}
                        aria-label={`Buy ${item.name} for ${item.price} XP`}
                        size="sm"
                        className="rounded-full w-[88px]"
                      >
                        {isPurchased ? <Check className="w-4 h-4 mr-2" /> : <ShoppingCart className="w-4 h-4 mr-2" />}
                        {isPurchased ? 'Owned' : 'Buy'}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
        </div>
        <div className="text-center text-muted-foreground mt-8">
            <p>More items coming soon!</p>
            <p className="text-xs">You can add more items in <code className="font-mono bg-muted text-muted-foreground rounded px-1 py-0.5">src/lib/shop-items.ts</code>.</p>
        </div>
      </main>
    </div>
  );
}
