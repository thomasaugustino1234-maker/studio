'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flame, Star, BookOpenCheck, ShieldAlert, Repeat, Trophy, Award, Medal } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { questsData, Topic } from '@/lib/quests-data';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Mock Data
const userStats = {
  streak: 12,
  totalXp: 4850,
  lessonsCompleted: 34,
  perfectLessons: 8,
};

const weeklyActivityData = [
  { day: 'Mon', minutes: 30 },
  { day: 'Tue', minutes: 45 },
  { day: 'Wed', minutes: 20 },
  { day: 'Thu', minutes: 60 },
  { day: 'Fri', minutes: 35 },
  { day: 'Sat', minutes: 75 },
  { day: 'Sun', minutes: 15 },
];

const achievements = [
    { name: 'Streak Starter', icon: Flame, description: 'Complete a 3-day streak.', unlocked: true },
    { name: 'Scholar', icon: BookOpenCheck, description: 'Complete 10 lessons.', unlocked: true },
    { name: 'Perfect Score', icon: Trophy, description: 'Get 100% in a lesson.', unlocked: true },
    { name: 'Weekend Warrior', icon: Award, description: 'Complete a lesson on a weekend.', unlocked: true },
    { name: 'Unit 1 Master', icon: Medal, description: 'Complete all topics in Unit 1.', unlocked: false },
    { name: 'XP Hoarder', icon: Star, description: 'Earn 5,000 XP.', unlocked: false },
];


export default function ProgressPage() {
    const [isClient, setIsClient] = useState(false);
    const [activeDays, setActiveDays] = useState<Date[]>([]);
    const [weakestTopics, setWeakestTopics] = useState<(Topic & { unitTitle: string })[]>([]);
    
    useEffect(() => {
        setIsClient(true);

        // Simulate fetching active days and progress
        const today = new Date();
        const demoActiveDays = [
            today,
            new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
            new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
            new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000),
            new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000),
        ];
        setActiveDays(demoActiveDays);

        const savedProgressString = localStorage.getItem('lingolink-progress');
        if (savedProgressString) {
            const savedProgress = JSON.parse(savedProgressString);
            const weakTopics: (Topic & { unitTitle: string })[] = [];

            questsData.forEach(unit => {
                unit.topics.forEach(topic => {
                    const progressStatus = savedProgress[topic.id]?.status;
                    if (progressStatus === 'completed-red' || progressStatus === 'completed-yellow') {
                        weakTopics.push({
                            ...topic,
                            unitTitle: `Unit ${unit.unitNumber}: ${unit.title}`
                        });
                    }
                });
            });
            setWeakestTopics(weakTopics);
        }

    }, []);

    const StatCard = ({ icon: Icon, title, value, color }: { icon: React.ElementType, title: string, value: string | number, color: string }) => (
        <Card className="bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <Icon className={cn("h-5 w-5", color)} />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
            </CardContent>
        </Card>
    );

  return (
    <div className="flex flex-col h-full bg-secondary text-foreground">
        <header className="flex items-center justify-between p-4 sm:p-6 border-b bg-background">
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">Progress</h1>
            </div>
            <p className="text-sm text-muted-foreground font-medium">Your learning journey</p>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
            <div className="grid gap-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   <StatCard icon={Flame} title="Current Streak" value={`${userStats.streak} days`} color="text-orange-500" />
                   <StatCard icon={Star} title="Total XP" value={userStats.totalXp.toLocaleString()} color="text-yellow-500" />
                   <StatCard icon={BookOpenCheck} title="Lessons Done" value={userStats.lessonsCompleted} color="text-primary" />
                   <StatCard icon={Trophy} title="Perfect Lessons" value={userStats.perfectLessons} color="text-green-500" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                     <Card className="bg-card rounded-3xl">
                        <CardHeader>
                            <CardTitle>Weekly Activity</CardTitle>
                            <CardDescription>Minutes spent learning this week</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <ResponsiveContainer width="100%" height={200}>
                                <BarChart data={weeklyActivityData}>
                                    <XAxis
                                        dataKey="day"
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
                                        width={30}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'hsl(var(--accent))' }}
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-background p-2 border rounded-lg shadow-sm">
                                                        <p className="text-sm font-bold">{`${payload[0].value} minutes`}</p>
                                                    </div>
                                                );
                                            }
                                            return null;
                                        }}
                                    />
                                    <Bar dataKey="minutes" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                     <Card className="bg-card rounded-3xl flex flex-col items-center justify-center p-4">
                        <h3 className="text-lg font-bold mb-4">Your Activity Calendar</h3>
                        {isClient && (
                            <Calendar
                                mode="multiple"
                                selected={activeDays}
                                onSelect={() => {}}
                                className="p-0"
                                classNames={{
                                    day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                                    day_today: "bg-accent text-accent-foreground",
                                }}
                                disabled={{ after: new Date() }}
                            />
                        )}
                    </Card>
                </div>
                
                {isClient && weakestTopics.length > 0 && (
                     <Card className="bg-card rounded-3xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><ShieldAlert className="w-6 h-6 text-yellow-500" /> Topics to Review</CardTitle>
                            <CardDescription>You had some trouble with these. Give them another try!</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {weakestTopics.map(topic => (
                                    <div key={topic.id} className={cn("p-4 rounded-xl flex justify-between items-center", topic.status === 'completed-yellow' ? 'bg-yellow-100/50' : 'bg-red-100/50')}>
                                        <div>
                                            <p className="font-bold">{topic.title}</p>
                                            <p className="text-sm text-muted-foreground">{topic.unitTitle}</p>
                                        </div>
                                        <Button asChild size="sm" className="rounded-full">
                                            <Link href={`/quests/${topic.id}`}>
                                                <Repeat className="w-4 h-4 mr-2" />
                                                Retry
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
                
                 <Card className="bg-card rounded-3xl">
                    <CardHeader>
                        <CardTitle>Achievements</CardTitle>
                        <CardDescription>Milestones you've unlocked on your journey.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center">
                        {achievements.map(ach => {
                            const Icon = ach.icon;
                            return (
                                <div key={ach.name} className={cn("flex flex-col items-center gap-2", !ach.unlocked && "opacity-40")}>
                                     <div className={cn(
                                         "w-20 h-20 rounded-full flex items-center justify-center",
                                         ach.unlocked ? "bg-yellow-400" : "bg-muted"
                                     )}>
                                        <Icon className={cn("w-10 h-10", ach.unlocked ? "text-white" : "text-muted-foreground")} />
                                    </div>
                                    <p className="font-bold text-sm">{ach.name}</p>
                                    <p className="text-xs text-muted-foreground">{ach.description}</p>
                                </div>
                            )
                        })}
                    </CardContent>
                 </Card>
            </div>
        </main>
    </div>
  );
}
