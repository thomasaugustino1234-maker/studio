'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Gem, ShoppingCart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { shopItems, ShopItem } from '@/lib/shop-items';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function ShopPage() {
  const [userXp, setUserXp] = useState(2500);
  const { toast } = useToast();

  const handlePurchase = (item: ShopItem) => {
    if (userXp >= item.price) {
      setUserXp(userXp - item.price);
      toast({
        title: 'Purchase Successful!',
        description: `You've bought "${item.name}" for ${item.price} XP.`,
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
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <h1 className="text-2xl font-bold">Shop</h1>
        </div>
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <span>{userXp.toLocaleString()} XP</span>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {shopItems.map((item) => {
            const placeholderImage = PlaceHolderImages.find(img => img.id === item.imageId);
            const canAfford = userXp >= item.price;
            return (
              <Card key={item.id} className="flex flex-col overflow-hidden bg-card rounded-lg shadow-sm">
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
                    disabled={!canAfford}
                    aria-label={`Buy ${item.name} for ${item.price} XP`}
                    size="sm"
                    className="rounded-full"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy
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
