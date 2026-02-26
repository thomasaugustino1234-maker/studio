import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Flame, Zap, Trophy, Repeat, BookOpenCheck } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const parrotMascot = PlaceHolderImages.find(img => img.id === 'parrot-mascot');

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 sm:p-6 border-b lg:border-none">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-headline">Good morning!</h1>
          <p className="text-muted-foreground">Time for your daily lesson.</p>
        </div>
        <div className="lg:hidden">
          <SidebarTrigger />
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden shadow-soft-lg rounded-2xl">
              <CardHeader className="p-6">
                <CardTitle className="text-primary text-2xl font-headline">Continue your lesson</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-xl">
                    <BookOpenCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Unit 3: Common Phrases</h3>
                    <p className="text-sm text-muted-foreground">Topic: Greetings</p>
                  </div>
                </div>
                <Progress value={60} className="h-3" />
              </CardContent>
              <CardFooter className="bg-secondary/50 p-6">
                <Button size="lg" className="w-full text-lg py-6 shadow-lg shadow-primary/30 rounded-xl">Continue Lesson</Button>
              </CardFooter>
            </Card>

            <Card className="shadow-soft-lg rounded-2xl">
              <CardHeader>
                <CardTitle className="font-headline">Daily Quests</CardTitle>
                <CardDescription>Complete quests to earn extra XP!</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary">
                  <div className="flex items-center gap-4">
                    <div className="text-accent-foreground p-2 rounded-lg bg-accent/80">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Earn 50 XP</p>
                      <Progress value={20} className="w-32 h-2 mt-1" />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-accent-foreground">+20 XP</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary">
                  <div className="flex items-center gap-4">
                    <div className="text-accent-foreground p-2 rounded-lg bg-accent/80">
                      <Repeat className="w-6 h-6" />
                    </div>
                    <p className="font-semibold">Complete 3 lessons</p>
                  </div>
                  <span className="text-sm font-bold text-accent-foreground">+30 XP</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="flex flex-col items-center text-center shadow-soft-lg rounded-2xl p-6 bg-primary/5">
              {parrotMascot && (
                <Image
                  src={parrotMascot.imageUrl}
                  alt={parrotMascot.description}
                  width={120}
                  height={120}
                  className="rounded-full mb-4 border-4 border-background shadow-md"
                  data-ai-hint={parrotMascot.imageHint}
                />
              )}
              <p className="font-medium text-lg text-primary">"Keep up the great work! Every word you learn is a step forward."</p>
            </Card>
            <Card className="shadow-soft-lg rounded-2xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-medium">Daily XP</CardTitle>
                <Zap className="w-5 h-5 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">120 XP</div>
                <p className="text-xs text-muted-foreground">Goal: 200 XP</p>
              </CardContent>
            </Card>
            <Card className="shadow-soft-lg rounded-2xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-medium">Streak</CardTitle>
                <Flame className="w-5 h-5 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12 Days</div>
                <p className="text-xs text-muted-foreground">Keep it going!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
