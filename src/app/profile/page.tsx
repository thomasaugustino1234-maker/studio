'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Flame, Star, BookOpenCheck, Medal, Trophy, Award, Pen, PlusCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription, SheetFooter, SheetClose } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { parseISO } from 'date-fns';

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

const availableCourses = [
    { id: 'es', name: 'Spanish', flagId: 'spain-flag' },
    { id: 'fr', name: 'French', flagId: 'france-flag' },
    { id: 'ar', name: 'Arabic', flagId: 'arabic-flag' },
    { id: 'en', name: 'English', flagId: 'english-flag' },
    { id: 'sw', name: 'Swahili', flagId: 'swahili-flag' },
];

export default function ProfilePage() {
    const { toast } = useToast();
    
    const [profile, setProfile] = useState({ name: 'Jacob', username: '@jacob_lingo', avatarId: 'user-avatar' });
    const [currentCourse, setCurrentCourse] = useState(availableCourses[0]);
    const [isClient, setIsClient] = useState(false);
    
    const [totalXp, setTotalXp] = useState(0);
    const [lessonsCompleted, setLessonsCompleted] = useState(0);
    const [streak, setStreak] = useState(0);

    const [editName, setEditName] = useState(profile.name);
    const [editUsername, setEditUsername] = useState(profile.username);
    const [editAvatarId, setEditAvatarId] = useState(profile.avatarId);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const storedProfile = localStorage.getItem('lingolink-profile');
        if (storedProfile) {
            const parsedProfile = JSON.parse(storedProfile);
            setProfile(parsedProfile);
            setEditName(parsedProfile.name);
            setEditUsername(parsedProfile.username);
            setEditAvatarId(parsedProfile.avatarId);
        }

        const storedCourse = localStorage.getItem('lingolink-course');
        if (storedCourse) {
            setCurrentCourse(JSON.parse(storedCourse));
        }

        const savedProgressString = localStorage.getItem('lingolink-progress');
        if (savedProgressString) {
            const savedProgress = JSON.parse(savedProgressString);
            
            if (savedProgress.activity && Array.isArray(savedProgress.activity)) {
                const activityDates = savedProgress.activity.map(a => parseISO(a.date));
                setTotalXp(savedProgress.activity.reduce((acc, curr) => acc + curr.xp, 0));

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
            }

            if (savedProgress.topics) {
                setLessonsCompleted(Object.keys(savedProgress.topics).length);
            }
        }
    }, []);

    const handleProfileSave = () => {
        const newProfile = {
            name: editName,
            username: editUsername,
            avatarId: editAvatarId
        };
        setProfile(newProfile);
        localStorage.setItem('lingolink-profile', JSON.stringify(newProfile));
        toast({
            title: "Profile Updated!",
            description: "Your changes have been successfully saved.",
        });
        setIsSheetOpen(false);
    };

    const handleSwitchCourse = (course: {id: string, name: string, flagId: string}) => {
        setCurrentCourse(course);
        localStorage.setItem('lingolink-course', JSON.stringify(course));
        toast({
            title: "Course Switched!",
            description: `You are now learning ${course.name}. Your Quests page has been updated.`,
        });
    };
    
    const userAvatar = PlaceHolderImages.find(img => img.id === profile.avatarId) || PlaceHolderImages.find(img => img.id === 'user-avatar');
    
    const availableAvatars = PlaceHolderImages.filter(img => 
        img.id.includes('avatar') || img.id === 'parrot-mascot' || img.id === 'shop-tutor-bot'
    );

  return (
    <div className="flex flex-col h-full bg-secondary text-foreground">
        <header className="flex items-center justify-between p-4 sm:p-6 border-b bg-background">
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">Profile</h1>
            </div>
            <Sheet open={isSheetOpen} onOpenChange={(open) => {
                 if (open) {
                    setEditName(profile.name);
                    setEditUsername(profile.username);
                    setEditAvatarId(profile.avatarId);
                }
                setIsSheetOpen(open);
            }}>
                <SheetTrigger asChild>
                    <Button variant="outline">
                        <Pen className="mr-2 h-4 w-4" />
                        Edit Profile
                    </Button>
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Edit Profile</SheetTitle>
                        <SheetDescription>
                            Make changes to your profile here. Click save when you're done.
                        </SheetDescription>
                    </SheetHeader>
                    <div className="grid gap-6 py-6">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">Name</Label>
                            <Input id="name" value={editName} onChange={(e) => setEditName(e.target.value)} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="username" className="text-right">Username</Label>
                            <Input id="username" value={editUsername} onChange={(e) => setEditUsername(e.target.value)} className="col-span-3" />
                        </div>
                        <div>
                            <Label className="text-sm font-medium">Avatar</Label>
                            <div className="grid grid-cols-4 gap-4 pt-2">
                                {availableAvatars.map(avatar => (
                                    <button key={avatar.id} onClick={() => setEditAvatarId(avatar.id)} className={cn("rounded-full border-4 p-0.5", editAvatarId === avatar.id ? "border-primary" : "border-transparent")}>
                                        <Avatar className="h-16 w-16">
                                            <AvatarImage src={avatar.imageUrl} alt={avatar.description} />
                                            <AvatarFallback>{avatar.description.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <SheetFooter>
                        <SheetClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </SheetClose>
                        <Button onClick={handleProfileSave}>Save Changes</Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
            <div className="grid gap-6">
                <Card className="bg-card rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6">
                    <Avatar className="h-24 w-24 border-4 border-primary">
                        {isClient && userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={profile.name} />}
                        <AvatarFallback>{isClient ? profile.name.charAt(0) : 'J'}</AvatarFallback>
                    </Avatar>
                    <div className="text-center sm:text-left">
                        <h2 className="text-2xl font-bold">{isClient ? profile.name : 'Jacob'}</h2>
                        <p className="text-muted-foreground">{isClient ? profile.username : '@jacob_lingo'}</p>
                        <p className="text-sm text-muted-foreground mt-1">Joined June 2024</p>
                    </div>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                   <StatCard icon={Flame} title="Current Streak" value={`${streak} days`} color="text-orange-500" />
                   <StatCard icon={Star} title="Total XP" value={totalXp.toLocaleString()} color="text-yellow-500" />
                   <StatCard icon={BookOpenCheck} title="Lessons Done" value={lessonsCompleted} color="text-primary" />
                </div>
                
                 <Card className="bg-card rounded-3xl">
                    <CardHeader>
                        <CardTitle>My Course</CardTitle>
                        <CardDescription>Your current language learning journey.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isClient && (() => {
                            const flagImage = PlaceHolderImages.find(f => f.id === currentCourse.flagId);
                            return (
                                <div key={currentCourse.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary">
                                    <div className="flex items-center gap-4">
                                        {flagImage && <Image src={flagImage.imageUrl} alt={`${currentCourse.name} flag`} width={40} height={30} className="rounded-md" />}
                                        <p className="font-bold text-lg">{currentCourse.name}</p>
                                    </div>
                                    <span className="text-sm font-semibold text-primary">Current</span>
                                </div>
                            );
                        })()}
                         <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="w-full h-14 rounded-xl border-dashed border-2">
                                    <PlusCircle className="mr-2 h-5 w-5" />
                                    Switch course
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Choose a new course</SheetTitle>
                                </SheetHeader>
                                <div className="py-4 space-y-3">
                                    {availableCourses.map(course => {
                                        const flagImage = PlaceHolderImages.find(f => f.id === course.flagId);
                                        return (
                                            <Button
                                                key={course.id}
                                                variant="outline"
                                                className="w-full h-16 justify-start p-4 text-lg"
                                                onClick={() => handleSwitchCourse(course)}
                                                disabled={isClient && course.id === currentCourse.id}
                                            >
                                                {flagImage && <Image src={flagImage.imageUrl} alt={`${course.name} flag`} width={40} height={30} className="rounded-md mr-4" />}
                                                <span>{course.name}</span>
                                            </Button>
                                        )
                                    })}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </CardContent>
                </Card>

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
