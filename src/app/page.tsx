'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bell, Crown, Search, Star, PlayCircle, MoreHorizontal, Gem, BookOpen, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const dailyQuests = [
  { title: "Complete 3 lessons", progress: 100, xp: 50 },
  { title: "Earn 100 XP", progress: 75, xp: 25 },
  { title: "Practice 10 minutes", progress: 50, xp: 20 },
];

export default function Home() {
  const spainFlag = PlaceHolderImages.find(img => img.id === 'spain-flag');
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <div className="flex flex-col h-full bg-background text-foreground">
      <header className="flex items-center justify-between p-4 sm:p-6 border-b">
        <div className="flex items-center gap-4">
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <h1 className="text-2xl font-bold">Hello, Jacob!</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search..." className="w-64 pl-10 bg-card rounded-full" />
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-6 w-6" />
          </Button>
          <Avatar className="h-10 w-10 border-2 border-primary">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback>J</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-2xl bg-card overflow-hidden shadow-soft-lg">
            <CardContent className="p-0 flex flex-col md:flex-row items-center">
              {spainFlag && (
                  <div className="w-full md:w-1/3 relative aspect-video md:aspect-auto md:h-full">
                      <Image
                        src={spainFlag.imageUrl}
                        alt={spainFlag.description}
                        fill
                        className="object-cover"
                        data-ai-hint={spainFlag.imageHint}
                      />
                  </div>
              )}
              <div className="p-8 w-full md:w-2/3">
                <p className="text-sm font-semibold text-primary">CONTINUE LEARNING</p>
                <CardTitle className="text-2xl font-bold mt-1">Spanish B2</CardTitle>
                <CardDescription className="text-muted-foreground mt-2">
                  You have completed 6 out of 10 lessons. Keep up the great work!
                </CardDescription>
                <div className="flex items-center gap-4 mt-6">
                  <Progress value={60} className="w-full h-2 bg-primary/20" />
                  <span className="text-sm font-bold text-primary">60%</span>
                </div>
                <Button className="mt-8 rounded-full font-bold px-6">
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Continue lesson
                </Button>
              </div>
            </CardContent>
          </Card>

          <h2 className="text-xl font-bold">Your Next Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="rounded-2xl bg-card shadow-soft-lg hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <span>Practice Vocabulary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Strengthen your word power with flashcards and quizzes.</p>
                </CardContent>
                 <CardFooter>
                  <Button variant="outline" className="rounded-full">Start Practice</Button>
                </CardFooter>
              </Card>
              <Card className="rounded-2xl bg-card shadow-soft-lg hover:shadow-lg transition-shadow">
                <CardHeader>
                   <CardTitle className="flex items-center gap-3">
                    <div className="p-3 bg-accent/80 rounded-lg">
                      <ShieldCheck className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <span>Review Mistakes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Learn from your past errors to master difficult concepts.</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="rounded-full">Start Review</Button>
                </CardFooter>
              </Card>
            </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
            <Card className="rounded-2xl bg-card shadow-soft-lg">
              <CardHeader>
                <CardTitle>Leaderboard</CardTitle>
                <CardDescription>Your weekly ranking</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg">5</span>
                     <Avatar className="h-10 w-10">
                      {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
                      <AvatarFallback>J</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold">You</p>
                      <p className="text-sm text-primary font-semibold">1,200 XP</p>
                    </div>
                  </div>
                  <Crown className="w-6 h-6 text-yellow-500" />
                </div>
                 <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-muted-foreground">6</span>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="https://picsum.photos/seed/friend1/100/100" alt="Friend 1" />
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">Alex</p>
                      <p className="text-sm text-muted-foreground">1,150 XP</p>
                    </div>
                  </div>
                </div>
                 <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-muted-foreground">7</span>
                     <Avatar className="h-10 w-10">
                      <AvatarImage src="https://picsum.photos/seed/friend2/100/100" alt="Friend 2" />
                      <AvatarFallback>S</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">Sarah</p>
                      <p className="text-sm text-muted-foreground">1,100 XP</p>
                    </div>
                  </div>
                </div>
                <Button variant="link" className="w-full">View full leaderboard</Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl bg-card shadow-soft-lg">
              <CardHeader>
                <CardTitle>Daily Quests</CardTitle>
                <CardDescription>Complete quests to earn XP</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dailyQuests.map((quest, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-semibold text-sm">{quest.title}</p>
                      <p className="text-sm font-bold text-primary flex items-center gap-1">
                        <Gem className="w-4 h-4" /> +{quest.xp}
                      </p>
                    </div>
                    <Progress value={quest.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

             <Card className="rounded-2xl bg-card shadow-soft-lg text-center p-6">
                <CardTitle className="text-xl mb-2">Go Pro</CardTitle>
                <CardDescription className="mb-4">Unlock all features and get unlimited hearts!</CardDescription>
                <Button className="w-full rounded-full font-bold bg-yellow-500 text-black hover:bg-yellow-600">
                  <Star className="w-5 h-5 mr-2" />
                  Upgrade Now
                </Button>
              </Card>
        </div>
      </main>
    </div>
  );
}
