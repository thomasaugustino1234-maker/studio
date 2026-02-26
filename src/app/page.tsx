'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bell, ArrowRight, BookOpen, Flame, Star, MoreHorizontal, Activity, Trophy } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { getQuestsData, Topic } from '@/lib/quests-data';
import { subDays, format, parseISO, eachDayOfInterval } from 'date-fns';
import { cn } from '@/lib/utils';


const StatCard = ({ icon: Icon, title, value, color, href }: { icon: React.ElementType, title: string, value: string | number, color: string, href?: string }) => {
    const content = (
        <Card className="rounded-3xl bg-secondary h-full">
            <CardContent className="p-4 space-y-2 flex flex-col justify-between h-full">
                <div>
                    <div className={cn("p-2 bg-white rounded-xl w-min mb-2", color)}>
                        <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-muted-foreground">{title}</p>
                </div>
                <p className="text-3xl font-bold">{value}</p>
            </CardContent>
        </Card>
    );

    if (href) {
        return <Link href={href} className="transition-transform hover:scale-105">{content}</Link>;
    }
    return content;
};

const WeeklyActivityChart = ({ data }: { data: { name: string; minutes: number }[] }) => (
    <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
             <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
            />
            <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                unit="m"
            />
            <Tooltip
                cursor={{ fill: 'hsl(var(--accent))' }}
                content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                        return (
                            <div className="bg-background p-2 border rounded-lg shadow-sm">
                                <p className="font-bold">{label}</p>
                                <p className="text-sm text-primary">{`Time: ${payload[0].value} min`}</p>
                            </div>
                        );
                    }
                    return null;
                }}
            />
            <Bar dataKey="minutes" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} barSize={20} />
        </BarChart>
    </ResponsiveContainer>
);


export default function Home() {
  const [profile, setProfile] = useState({ name: 'Jacob', avatarId: 'user-avatar' });
  const [isClient, setIsClient] = useState(false);
  const [nextTopic, setNextTopic] = useState<(Topic & { unitTitle: string }) | null>(null);
  const [totalXp, setTotalXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lessonsDone, setLessonsDone] = useState(0);
  const [weeklyActivity, setWeeklyActivity] = useState<{ name: string; minutes: number }[]>([]);
  const [hasTrophy, setHasTrophy] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const storedProfile = localStorage.getItem('lingolink-profile');
    if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setProfile({ name: parsedProfile.name, avatarId: parsedProfile.avatarId });
    }
    
    const storedCourse = localStorage.getItem('lingolink-course');
    const course = storedCourse ? JSON.parse(storedCourse) : { id: 'es' };
    const questsData = getQuestsData(course.id);

    const savedProgressString = localStorage.getItem('lingolink-progress');
    if (!savedProgressString) {
        // Set next topic to the first one if no progress
        const firstUnit = questsData[0];
        if (firstUnit && firstUnit.topics.length > 0) {
            const firstTopic = firstUnit.topics[0];
            setNextTopic({ ...firstTopic, unitTitle: `Unit ${firstUnit.unitNumber}: ${firstUnit.title}` });
        }
        return;
    };

    const savedProgress = JSON.parse(savedProgressString);
    
    if (savedProgress.hasTrophy) {
      setHasTrophy(true);
    }
    
    // Calculate Stats
    if (savedProgress.activity && Array.isArray(savedProgress.activity)) {
        const activityDates = savedProgress.activity.map(a => parseISO(a.date));
        setTotalXp(savedProgress.activity.reduce((acc, curr) => acc + curr.xp, 0));

        // Calculate Streak
        if (activityDates.length > 0) {
            const sortedDays = activityDates.map(d => d.getTime()).sort((a, b) => b - a);
            let currentStreak = 0;
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            const firstDay = new Date(sortedDays[0]);
            firstDay.setHours(0,0,0,0);

            if (firstDay.getTime() === today.getTime() || firstDay.getTime() === yesterday.getTime()) {
                currentStreak = 1;
                for (let i = 0; i < sortedDays.length - 1; i++) {
                    const current = new Date(sortedDays[i]);
                    const next = new Date(sortedDays[i+1]);
                    current.setHours(0,0,0,0);
                    next.setHours(0,0,0,0);
                    const diffTime = current.getTime() - next.getTime();
                    const diffDays = diffTime / (1000 * 3600 * 24);
                    if (diffDays === 1) currentStreak++;
                    else if (diffDays > 1) break;
                }
            }
            setStreak(currentStreak);
        }

        // Calculate Weekly Activity (assuming XP maps to minutes for now, e.g. 10xp = 1 min)
        const last7Days = eachDayOfInterval({ start: subDays(new Date(), 6), end: new Date() });
        const activityData = last7Days.map(day => {
            const dayString = format(day, 'E');
            const activityForDay = savedProgress.activity.find(a => format(parseISO(a.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'));
            return {
                name: dayString,
                minutes: activityForDay ? Math.round(activityForDay.xp / 10) : 0,
            };
        });
        setWeeklyActivity(activityData);
    }
    
    if (savedProgress.topics) {
        setLessonsDone(Object.keys(savedProgress.topics).length);
    }

    // Find Next Topic
    let nextTopicFound: (Topic & { unitTitle: string }) | null = null;
    const dynamicQuestsData = questsData.map(unit => ({
        ...unit,
        topics: unit.topics.map(topic => ({
            ...topic,
            status: savedProgress.topics?.[topic.id]?.status || topic.status,
        }))
    }));

    for (const unit of dynamicQuestsData) {
        for (const topic of unit.topics) {
            if (topic.status === 'active') {
                nextTopicFound = { ...topic, unitTitle: `Unit ${unit.unitNumber}: ${unit.title}`};
                break;
            }
        }
        if (nextTopicFound) break;
    }
    setNextTopic(nextTopicFound);

  }, []);
  
  const userAvatar = PlaceHolderImages.find(img => img.id === profile.avatarId) || PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border-2 border-primary/50">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold">Hello, {profile.name}</h1>
            <p className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400"/> {isClient ? totalXp.toLocaleString() : '...'} XP
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full bg-card shadow-sm">
          <Bell className="h-5 w-5" />
        </Button>
      </header>

      <main className="flex-1 bg-secondary/50 rounded-t-3xl -mt-4 p-6 space-y-6">
        <Card className="rounded-3xl shadow-lg bg-primary text-primary-foreground overflow-hidden">
          {isClient ? (
              nextTopic ? (
                <Link href={`/quests/${nextTopic.id}`} className="block hover:bg-primary/90 transition-colors">
                    <CardContent className="p-6 flex items-center justify-between gap-4">
                        <div className="space-y-1">
                        <p className="text-sm font-semibold opacity-80">Continue learning</p>
                        <h2 className="text-xl font-bold">{nextTopic.title}</h2>
                        <p className="text-sm opacity-80">{nextTopic.unitTitle}</p>
                        </div>
                        <div className="bg-white/20 p-3 rounded-full">
                            <ArrowRight className="h-6 w-6 text-white"/>
                        </div>
                    </CardContent>
                </Link>
              ) : (
                <CardContent className="p-6">
                    <h2 className="text-2xl font-bold">All caught up!</h2>
                    <p className="text-sm text-primary-foreground/80">You've completed all available lessons. Great job!</p>
                </CardContent>
              )
          ) : (
             <CardContent className="p-6">
                <div className="h-20 w-full bg-white/20 rounded-xl animate-pulse"/>
             </CardContent>
          )}
        </Card>
        
        {isClient && hasTrophy && (
            <Card className={cn("rounded-3xl", streak > 0 ? 'bg-yellow-100 border-yellow-300' : 'bg-blue-50 border-blue-200')}>
                <CardContent className="p-4 flex items-center gap-4">
                    {streak > 0 ? (
                        <Trophy className="w-10 h-10 text-yellow-500 animate-trophy-pulse" fill="currentColor"/>
                    ) : (
                        <Trophy className="w-10 h-10 text-blue-300" fill="currentColor" />
                    )}
                    <div>
                        <h3 className="font-bold text-lg">{streak > 0 ? 'Golden Trophy Active!' : 'Trophy Frozen!'}</h3>
                        <p className="text-sm text-muted-foreground">{streak > 0 ? 'Keep your streak going to keep it shining!' : 'Losing your streak froze your trophy. Complete a perfect lesson to restore it!'}</p>
                    </div>
                </CardContent>
            </Card>
        )}

        <div className="grid grid-cols-2 gap-4">
            {isClient ? (
                <>
                    <StatCard icon={Flame} title="Day Streak" value={streak} color="bg-orange-100 text-orange-500" href="/progress" />
                    <StatCard icon={BookOpen} title="Lessons Done" value={lessonsDone} color="bg-purple-100 text-purple-500" href="/progress" />
                </>
            ) : (
                <>
                    <Card className="rounded-3xl bg-secondary h-[132px]"><CardContent className="p-4 h-full"><div className="h-full w-full bg-muted rounded-xl animate-pulse"/></CardContent></Card>
                    <Card className="rounded-3xl bg-secondary h-[132px]"><CardContent className="p-4 h-full"><div className="h-full w-full bg-muted rounded-xl animate-pulse"/></CardContent></Card>
                </>
            )}
        </div>

        <Card className="rounded-3xl bg-card">
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <Activity className="w-6 h-6"/>
                        <span>Weekly Activity</span>
                     </div>
                    <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                        <MoreHorizontal className="h-5 w-5 text-muted-foreground"/>
                    </Button>
                </CardTitle>
                <CardDescription>Time spent learning this week (in minutes)</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
                {isClient ? <WeeklyActivityChart data={weeklyActivity} /> : <div className="w-full h-[200px] bg-muted rounded-xl animate-pulse" />}
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
