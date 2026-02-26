'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getQuestsData, Unit, Topic } from '@/lib/quests-data';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Check, Lock, Star, BookOpen, Hand, CaseSensitive, MessageSquare, Languages, Users, Pen, Briefcase, UtensilsCrossed, Apple, GlassWater, ShoppingBasket, Map, Bus, Plane, History, FastForward, Calendar, Globe, Sparkles, X, Bookmark, Trophy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { parseISO } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const icons: { [key: string]: React.ElementType } = {
  Hand, CaseSensitive, MessageSquare, Languages, Users, Pen, Briefcase, UtensilsCrossed, Apple, GlassWater, ShoppingBasket, Map, Bus, Plane, History, FastForward, Calendar, Globe,
};

const TopicIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = icons[name];
  if (!Icon) return <BookOpen className={className} />;
  return <Icon className={className} />;
};


const TopicNode = ({ topic, index }: { topic: Topic, index: number }) => {
  const searchParams = useSearchParams();
  const justCompletedId = searchParams.get('completed');
  const performance = searchParams.get('performance');

  const [isSaved, setIsSaved] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedLibrary = localStorage.getItem('lingolink-library');
    if (storedLibrary) {
      const libraryData = JSON.parse(storedLibrary);
      setIsSaved(libraryData.savedTopics?.includes(topic.id) || false);
    }
  }, [topic.id]);

  const handleSaveToggle = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const newIsSaved = !isSaved;
      setIsSaved(newIsSaved);

      const storedLibrary = localStorage.getItem('lingolink-library');
      const libraryData = storedLibrary ? JSON.parse(storedLibrary) : { savedTopics: [], purchasedItems: [] };
      
      let newSavedTopics;
      if (newIsSaved) {
          newSavedTopics = [...(libraryData.savedTopics || []), topic.id];
      } else {
          newSavedTopics = (libraryData.savedTopics || []).filter((id: string) => id !== topic.id);
      }
      localStorage.setItem('lingolink-library', JSON.stringify({ ...libraryData, savedTopics: newSavedTopics }));
  };

  const isJustCompleted = topic.id === justCompletedId;

  const statusInfo = {
    locked: {
      buttonClasses: 'bg-muted text-muted-foreground border-gray-300 border-b-4 cursor-not-allowed',
      icon: Lock,
      iconClasses: 'text-muted-foreground/60',
      popoverBorder: 'border-muted'
    },
    active: {
      buttonClasses: 'bg-primary text-primary-foreground border-purple-800 border-b-4 animate-bounce',
      icon: Star,
      iconClasses: 'text-white',
      popoverBorder: 'border-primary'
    },
    'completed-green': {
      buttonClasses: 'bg-green-500 text-white border-green-700 border-b-4',
      icon: Check,
      iconClasses: 'text-white',
      popoverBorder: 'border-green-500',
    },
    'completed-yellow': {
      buttonClasses: 'bg-yellow-400 text-white border-yellow-600 border-b-4',
      icon: Check,
      iconClasses: 'text-white',
      popoverBorder: 'border-yellow-500',
    },
    'completed-red': {
      buttonClasses: 'bg-red-500 text-white border-red-700 border-b-4',
      icon: X,
      iconClasses: 'text-white',
      popoverBorder: 'border-red-500',
    }
  };

  const statusKey = topic.status as keyof typeof statusInfo;
  const currentStatus = statusInfo[statusKey] || statusInfo.locked;
  const isLeft = index % 4 === 1;
  const isRight = index % 4 === 3;
  
  const nodeContent = (
    <div className="relative group">
      <Button
        className={cn(
          'relative h-24 w-24 rounded-full p-0 flex items-center justify-center shadow-lg overflow-hidden',
          currentStatus.buttonClasses
        )}
        disabled={topic.status === 'locked'}
        aria-label={topic.title}
      >
        {isJustCompleted && (
          <div
            className={cn(
              'absolute bottom-0 left-0 w-full h-full animate-liquid-fill z-0',
              performance === 'green' && 'bg-green-400/70',
              performance === 'yellow' && 'bg-yellow-300/70',
              performance === 'red' && 'bg-red-400/70'
            )}
          />
        )}
        <TopicIcon name={topic.iconName} className={cn('h-10 w-10 relative z-10', currentStatus.iconClasses)} />
        
        {topic.status === 'active' && (
          <div className="absolute -bottom-3 z-20">
            <Star className="h-8 w-8 text-white bg-primary rounded-full p-1 border-4 border-secondary" />
          </div>
        )}
        {topic.status.startsWith('completed') && (
          <div className="absolute -bottom-3 z-20">
            <currentStatus.icon className={cn(
              "h-8 w-8 text-white rounded-full p-1 border-4 border-secondary",
              topic.status === 'completed-green' && 'bg-green-500',
              topic.status === 'completed-yellow' && 'bg-yellow-400',
              topic.status === 'completed-red' && 'bg-red-500'
            )} />
          </div>
        )}
      </Button>

      <div className={cn(
        "absolute w-48 rounded-xl bg-card p-3 shadow-lg -top-36 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto border-2 z-20",
         currentStatus.popoverBorder
      )}>
        <p className="font-bold text-card-foreground text-center">{topic.title}</p>
        <p className="text-sm text-muted-foreground text-center capitalize">{topic.status.split('-')[0]}</p>
        
        {isClient && topic.status !== 'locked' && (
            <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-1 right-1 h-8 w-8 text-muted-foreground hover:text-yellow-500"
                onClick={handleSaveToggle}
                aria-label="Save topic"
            >
                <Bookmark className={cn("w-5 h-5 transition-colors", isSaved && "fill-yellow-400 text-yellow-500")} />
            </Button>
        )}
        
        <div className={cn(
            "absolute left-1/2 -bottom-2 -translate-x-1/2 w-4 h-4 bg-card rotate-45 border-b-2 border-r-2",
            currentStatus.popoverBorder
         )} />
      </div>
    </div>
  );

  return (
    <div className={cn("flex justify-center", isLeft && "justify-start ml-24", isRight && "justify-end mr-24")}>
      {topic.status !== 'locked' ? (
        <Link href={`/quests/${topic.id}`} aria-disabled={topic.status === 'locked'} className={cn(topic.status === 'locked' && 'pointer-events-none')}>
          {nodeContent}
        </Link>
      ) : (
        nodeContent
      )}
    </div>
  );
};


const UnitSection = ({ unit, isLastUnit }: { unit: Unit, isLastUnit: boolean }) => {
  return (
    <section className="mb-16">
      <Card className="mb-12 rounded-2xl bg-primary text-primary-foreground shadow-lg sticky top-[89px] z-10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardDescription className="text-primary-foreground/80 font-bold">Unit {unit.unitNumber}</CardDescription>
              <CardTitle>{unit.title}</CardTitle>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 rounded-xl">
                  <BookOpen className="mr-2 h-5 w-5" />
                  <span className="font-bold">Guidebook</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md bg-card">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold mb-2">{unit.guidebook.title}</DialogTitle>
                  <DialogDescription as="div" className="text-base text-muted-foreground">
                    {unit.guidebook.summary}
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <h3 className="font-bold text-lg mb-3 text-card-foreground">Key Concepts:</h3>
                  <ul className="list-disc list-inside space-y-2 text-card-foreground/90">
                    {unit.guidebook.keyConcepts.map((concept, index) => (
                      <li key={index}>{concept}</li>
                    ))}
                  </ul>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
      </Card>
      
      <div className="relative space-y-10">
        {!isLastUnit && <div className="absolute left-1/2 top-0 h-full w-1.5 -translate-x-1/2 bg-border rounded-full" />}
        {unit.topics.map((topic, index) => (
          <TopicNode key={topic.id} topic={topic} index={index} />
        ))}
         <div className="flex justify-center">
            <Card className="h-28 w-28 rounded-full flex items-center justify-center bg-purple-200 border-4 border-purple-300 shadow-lg">
                <Star className="h-12 w-12 text-purple-600"/>
            </Card>
        </div>
      </div>
    </section>
  );
};

function QuestsPageContent() {
    const [currentCourse, setCurrentCourse] = useState({ id: 'es', name: 'Spanish', flagId: 'spain-flag' });
    const courseFlag = PlaceHolderImages.find(img => img.id === currentCourse.flagId);
    const [dynamicQuestsData, setDynamicQuestsData] = useState<Unit[]>([]);
    const [hasTrophy, setHasTrophy] = useState(false);
    const [streak, setStreak] = useState(0);

    useEffect(() => {
        const storedCourse = localStorage.getItem('lingolink-course');
        const course = storedCourse ? JSON.parse(storedCourse) : { id: 'es', name: 'Spanish', flagId: 'spain-flag' };
        setCurrentCourse(course);

        const courseQuests = getQuestsData(course.id);

        const savedProgressString = localStorage.getItem('lingolink-progress');
        if (savedProgressString) {
            const savedProgress = JSON.parse(savedProgressString);
            
            if (savedProgress.hasTrophy) {
                setHasTrophy(true);
            }

            if (savedProgress.activity && Array.isArray(savedProgress.activity)) {
                const activeDays = savedProgress.activity.map(a => parseISO(a.date));
                if (activeDays.length > 0) {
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
                }
            }

            const newQuestsData = courseQuests.map(unit => ({
                ...unit,
                topics: unit.topics.map(topic => {
                    const progressStatus = savedProgress.topics?.[topic.id]?.status;
                    if (progressStatus) {
                        return { ...topic, status: progressStatus };
                    }
                    return topic;
                })
            }));
            setDynamicQuestsData(newQuestsData);
        } else {
            setDynamicQuestsData(courseQuests);
        }
    }, []);

  return (
    <div className="flex flex-col h-full bg-secondary">
      <header className="sticky top-0 z-20 flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur-sm">
        <div className="flex items-center gap-4">
            {courseFlag && (
                <Image src={courseFlag.imageUrl} width={40} height={30} alt={`${currentCourse.name} Flag`} className="rounded-md" data-ai-hint={courseFlag.imageHint} />
            )}
            <h1 className="text-xl font-bold">{currentCourse.name}</h1>
        </div>
        <div className="flex items-center gap-4">
            <Button variant="ghost" className="rounded-full flex items-center px-3">
                <Star className="text-yellow-400 fill-yellow-400 h-6 w-6" /> <span className="ml-2 font-bold text-lg">43</span>
            </Button>
            <Button variant="ghost" className="rounded-full flex items-center px-3">
                <Sparkles className="text-blue-500 fill-blue-500 h-6 w-6" /> <span className="ml-2 font-bold text-lg">1200</span>
            </Button>
             {hasTrophy && (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            {streak > 0 ? (
                                <Trophy className="text-yellow-400 animate-trophy-pulse h-7 w-7" fill="currentColor" />
                            ) : (
                                <Trophy className="text-blue-300 h-7 w-7" fill="currentColor" />
                            )}
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{streak > 0 ? 'Golden Trophy Active!' : 'Trophy Frozen!'}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )}
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl p-6 pt-8">
          {dynamicQuestsData.map((unit, index) => (
            <UnitSection key={unit.id} unit={unit} isLastUnit={index === dynamicQuestsData.length - 1} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default function QuestsPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center"><p>Loading Quests...</p></div>}>
            <QuestsPageContent />
        </Suspense>
    )
}
