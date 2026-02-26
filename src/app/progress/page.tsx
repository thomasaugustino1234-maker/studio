'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Flame, Star, BookOpenCheck, ShieldAlert, Repeat, Trophy, Award, Medal, ChevronLeft, ChevronRight, PieChart as PieChartIcon, Activity } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { getQuestsData, Topic } from '@/lib/quests-data';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { subDays, format, parseISO } from 'date-fns';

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
    const [totalXp, setTotalXp] = useState(0);
    const [lessonsCompleted, setLessonsCompleted] = useState(0);
    const [streak, setStreak] = useState(0);

    const [xpChartData, setXpChartData] = useState<{ date: string; xp: number }[]>([]);
    const [performancePieData, setPerformancePieData] = useState<{ name: string; value: number }[]>([]);

    useEffect(() => {
        setIsClient(true);
        const storedCourse = localStorage.getItem('lingolink-course');
        const course = storedCourse ? JSON.parse(storedCourse) : { id: 'es' };
        const questsData = getQuestsData(course.id);

        const savedProgressString = localStorage.getItem('lingolink-progress');
        if (savedProgressString) {
            const savedProgress = JSON.parse(savedProgressString);
            
            if (savedProgress.activity && Array.isArray(savedProgress.activity)) {
                const activityDates = savedProgress.activity.map(a => parseISO(a.date));
                setActiveDays(activityDates);

                const total = savedProgress.activity.reduce((acc, curr) => acc + curr.xp, 0);
                setTotalXp(total);

                const last30Days = Array.from({ length: 30 }, (_, i) => subDays(new Date(), i)).reverse();
                const chartData = last30Days.map(date => {
                    const dateString = format(date, 'yyyy-MM-dd');
                    const activity = savedProgress.activity.find(a => a.date === dateString);
                    return {
                        date: format(date, 'MMM d'),
                        xp: activity ? activity.xp : 0
                    };
                });
                setXpChartData(chartData);
            }

            if (savedProgress.topics) {
                const topicEntries = Object.entries(savedProgress.topics);
                setLessonsCompleted(topicEntries.length);

                const statuses = topicEntries.map(([, data]) => (data as any).status);
                
                const greenCount = statuses.filter(s => s === 'completed-green').length;
                const yellowCount = statuses.filter(s => s === 'completed-yellow').length;
                const redCount = statuses.filter(s => s === 'completed-red').length;
                
                setPerformancePieData([
                    { name: 'Excellent', value: greenCount },
                    { name: 'Good', value: yellowCount },
                    { name: 'Review', value: redCount },
                ]);

                const weakTopics: (Topic & { unitTitle: string })[] = [];
                questsData.forEach(unit => {
                    unit.topics.forEach(topic => {
                        const progressStatus = savedProgress.topics[topic.id]?.status;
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
        }
    }, []);
    
    useEffect(() => {
        if (activeDays.length === 0) {
            setStreak(0);
            return;
        }

        const sortedDays = activeDays.map(d => d.getTime()).sort((a, b) => b - a);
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

                if (diffDays === 1) {
                    currentStreak++;
                } else if (diffDays > 1) {
                    break;
                }
            }
        }
        setStreak(currentStreak);
    }, [activeDays]);

    const PIE_COLORS = {
        Excellent: 'hsl(var(--chart-1))',
        Good: 'hsl(var(--chart-2))',
        Review: 'hsl(var(--chart-3))'
    };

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
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                   <StatCard icon={Flame} title="Current Streak" value={`${streak} days`} color="text-orange-500" />
                   <StatCard icon={Star} title="Total XP" value={totalXp.toLocaleString()} color="text-yellow-500" />
                   <StatCard icon={BookOpenCheck} title="Lessons Done" value={lessonsCompleted} color="text-primary" />
                </div>

                <div className="grid md:grid-cols-5 gap-6">
                     <Card className="bg-card rounded-3xl md:col-span-3">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Activity className="w-6 h-6" /> XP Over Time</CardTitle>
                            <CardDescription>Experience points earned over the last 30 days.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <ResponsiveContainer width="100%" height={250}>
                                <LineChart data={xpChartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: 'hsl(var(--accent))' }}
                                        content={({ active, payload, label }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-background p-2 border rounded-lg shadow-sm">
                                                        <p className="font-bold">{label}</p>
                                                        <p className="text-sm text-primary">{`XP: ${payload[0].value}`}</p>
                                                    </div>
                                                );
                                            }
                                            return null;
                                        }}
                                    />
                                    <Line type="monotone" dataKey="xp" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                     <Card className="bg-card rounded-3xl md:col-span-2">
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2"><PieChartIcon className="w-6 h-6" /> Lesson Performance</CardTitle>
                           <CardDescription>Breakdown of your lesson results.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie data={performancePieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                        {performancePieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[entry.name]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                 <Card className="bg-card rounded-3xl flex flex-col items-center justify-center p-2 sm:p-4">
                    <h3 className="text-lg font-bold my-4">Your Activity Calendar</h3>
                    {isClient && (
                         <Calendar
                            mode="multiple"
                            selected={activeDays}
                            onSelect={() => {}}
                            className="p-0 [&_button]:rounded-full"
                            classNames={{
                                head_cell: "w-full font-semibold",
                                day: "w-10 h-10",
                                day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground rounded-full",
                                day_today: "bg-accent text-accent-foreground rounded-full",
                                day_outside: "text-muted-foreground opacity-50 rounded-full",
                                month: "space-y-4 w-full",
                                caption_label: "text-lg font-bold",
                                nav_button: "h-8 w-8"
                            }}
                            components={{
                                IconLeft: ({ ...props }) => <ChevronLeft className="h-5 w-5" {...props} />,
                                IconRight: ({ ...props }) => <ChevronRight className="h-5 w-5" {...props} />,
                            }}
                            disabled={{ after: new Date() }}
                        />
                    )}
                </Card>
                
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
