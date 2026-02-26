'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bell, Crown, Search, Star, PlayCircle, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const progressData = [
  { name: 'Jan', progress: 20 },
  { name: 'Feb', progress: 35 },
  { name: 'Mar', progress: 30 },
  { name: 'Apr', progress: 50 },
  { name: 'May', progress: 45 },
  { name: 'Jun', progress: 60 },
  { name: 'Jul', progress: 75 },
];

export default function Home() {
  const spainFlag = PlaceHolderImages.find(img => img.id === 'spain-flag');
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <div className="flex flex-col h-full bg-background text-foreground">
      <header className="flex items-center justify-between p-4 sm:p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback>J</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Hello, Jacob!</h1>
            <p className="text-sm text-muted-foreground">Let's learn something new today!</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search..." className="w-64 pl-10 bg-card border-border" />
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-6 w-6" />
          </Button>
          <div className="lg:hidden">
            <SidebarTrigger />
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        <Card className="shadow-lg rounded-3xl bg-card overflow-hidden">
          <CardContent className="p-0 flex flex-col md:flex-row items-center">
            {spainFlag && (
                <div className="w-full md:w-1/3">
                    <Image
                      src={spainFlag.imageUrl}
                      alt={spainFlag.description}
                      width={400}
                      height={200}
                      className="object-cover h-full w-full"
                      data-ai-hint={spainFlag.imageHint}
                    />
                </div>
            )}
            <div className="p-6 w-full md:w-2/3">
              <p className="text-sm font-semibold text-primary">CONTINUE LEARNING</p>
              <CardTitle className="text-2xl font-bold mt-2">Spanish B2</CardTitle>
              <CardDescription className="text-muted-foreground mt-2">
                You have completed 6 out of 10 lessons.
              </CardDescription>
              <div className="flex items-center gap-4 mt-4">
                <Progress value={60} className="w-full h-2" />
                <span className="text-sm font-semibold">60%</span>
              </div>
              <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                <PlayCircle className="w-5 h-5 mr-2" />
                Continue lesson
              </Button>
            </div>
          </CardContent>
        </Card>

        <div>
            <h2 className="text-xl font-bold mb-4">Weekly Activity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-lg rounded-3xl bg-card">
                <CardContent className="p-6 flex items-center gap-6">
                    <div className="bg-primary/10 p-4 rounded-xl">
                        <Star className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Points</p>
                        <p className="text-3xl font-bold">1,200</p>
                    </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg rounded-3xl bg-card">
                <CardContent className="p-6 flex items-center gap-6">
                    <div className="bg-accent/10 p-4 rounded-xl">
                        <Crown className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Leaderboard</p>
                        <p className="text-3xl font-bold">#5</p>
                    </div>
                </CardContent>
              </Card>
            </div>
        </div>

        <Card className="shadow-lg rounded-3xl bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold">Monthly Progress</CardTitle>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <Tooltip
                    cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                    contentStyle={{
                      background: 'hsl(var(--card))',
                      borderRadius: 'var(--radius)',
                      border: '1px solid hsl(var(--border))',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="progress" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 5, fill: 'hsl(var(--primary))' }} activeDot={{ r: 8 }} name="Progress" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
