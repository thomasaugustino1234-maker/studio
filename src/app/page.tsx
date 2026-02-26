'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Bell, BookOpen, Clock, MoreHorizontal, Zap } from 'lucide-react';
import Image from 'next/image';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const progressData = [
  { name: 'June', lessons: 23 },
  { name: 'July', lessons: 43 },
  { name: 'August', lessons: 12 },
];

export default function Home() {
  const olympiadTrophy = PlaceHolderImages.find(img => img.id === 'olympiad-trophy');
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="flex items-center justify-between p-4 sm:p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback>J</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Hello, Jacob</h1>
            <p className="text-sm text-muted-foreground flex items-center">
              <Zap className="w-4 h-4 mr-1 text-yellow-500" />
              Progress: 76%
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-6 w-6" />
            </Button>
            <div className="lg:hidden">
                <SidebarTrigger />
            </div>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        <Card className="overflow-hidden shadow-lg rounded-3xl bg-primary text-primary-foreground relative">
          <CardContent className="p-6 flex justify-between items-center">
            <div className="z-10">
              <CardTitle className="text-2xl font-bold">A series of Olympiads</CardTitle>
              <CardDescription className="text-primary-foreground/80 mt-2 max-w-xs">
                A series of Olympiads for erudite people from all over the world
              </CardDescription>
              <Button size="icon" className="mt-6 rounded-full bg-white/20 hover:bg-white/30 text-white">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
            {olympiadTrophy && (
              <div className="absolute -right-8 -top-4 opacity-50">
                  <Image
                    src={olympiadTrophy.imageUrl}
                    alt={olympiadTrophy.description}
                    width={180}
                    height={180}
                    className="object-contain"
                    data-ai-hint={olympiadTrophy.imageHint}
                  />
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-6">
          <Card className="shadow-lg rounded-3xl">
            <CardContent className="p-6 flex items-start justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">Lessons</p>
                    <p className="text-3xl font-bold mt-1">78</p>
                </div>
                <div className="bg-accent/20 p-2 rounded-xl">
                    <BookOpen className="w-6 h-6 text-accent" />
                </div>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-3xl">
            <CardContent className="p-6 flex items-start justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">Hours</p>
                    <p className="text-3xl font-bold mt-1">43</p>
                </div>
                 <div className="bg-primary/20 p-2 rounded-xl">
                    <Clock className="w-6 h-6 text-primary" />
                </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-lg rounded-3xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold">Progress performance</CardTitle>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <Tooltip
                    cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                    contentStyle={{
                      background: 'hsl(var(--card))',
                      borderRadius: 'var(--radius)',
                      border: '1px solid hsl(var(--border))',
                    }}
                  />
                  <Bar dataKey="lessons" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
