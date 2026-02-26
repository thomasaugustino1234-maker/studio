'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bell, ArrowRight, BookOpen, Clock, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const progressData = [
  { month: 'June', lessons: 23 },
  { month: 'July', lessons: 43 },
  { month: 'August', lessons: 12 },
];

const ProgressChart = () => (
    <ResponsiveContainer width="100%" height={100}>
        <BarChart data={progressData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <XAxis
                dataKey="month"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
            />
            <YAxis hide={true} />
            <Bar dataKey="lessons" fill="hsl(var(--primary))" radius={[10, 10, 10, 10]} barSize={30} />
        </BarChart>
    </ResponsiveContainer>
);


export default function Home() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
  const olympiadTrophy = PlaceHolderImages.find(img => img.id === 'olympiad-trophy');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border-2 border-white">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback>J</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold">Hello, Jacob</h1>
            <p className="text-sm text-muted-foreground font-medium">Progress: 76%</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full bg-card shadow-sm">
          <Bell className="h-5 w-5" />
        </Button>
      </header>

      <div className="flex-1 bg-card rounded-t-3xl -mt-4 p-6 space-y-6">
        <Card className="rounded-3xl overflow-hidden shadow-lg bg-primary text-primary-foreground">
          <CardContent className="p-6 flex items-center gap-4">
            {olympiadTrophy && (
                <div className="w-24 h-24 relative flex-shrink-0">
                    <Image
                      src={olympiadTrophy.imageUrl}
                      alt={olympiadTrophy.description}
                      fill
                      className="object-contain"
                      data-ai-hint={olympiadTrophy.imageHint}
                    />
                </div>
            )}
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">A series of Olympiads</h2>
              <p className="text-sm text-primary-foreground/80">
                A series of Olympiads for erudite people from all over the world
              </p>
              <Button size="icon" className="rounded-full bg-black/20 text-white mt-2">
                <ArrowRight className="h-5 w-5"/>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-3xl bg-accent">
                <CardContent className="p-4 space-y-2">
                    <div className="p-2 bg-white rounded-xl w-min">
                        <BookOpen className="w-5 h-5 text-orange-400" />
                    </div>
                    <p className="text-sm text-muted-foreground">Lessons</p>
                    <p className="text-3xl font-bold">78</p>
                </CardContent>
            </Card>
            <Card className="rounded-3xl bg-secondary">
                <CardContent className="p-4 space-y-2">
                    <div className="p-2 bg-white rounded-xl w-min">
                        <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground">Hours</p>
                    <p className="text-3xl font-bold">43</p>
                </CardContent>
            </Card>
        </div>

        <Card className="rounded-3xl">
            <CardContent className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold">Progress performance</h3>
                    <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                        <MoreHorizontal className="h-5 w-5 text-muted-foreground"/>
                    </Button>
                </div>
                <ProgressChart />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
