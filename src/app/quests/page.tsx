'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { questsData, Unit, Topic } from '@/lib/quests-data';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Check, Lock, Star, BookOpen, Hand, CaseSensitive, MessageSquare, Languages, Users, Pen, Briefcase, UtensilsCrossed, Apple, GlassWater, ShoppingBasket, Map, Bus, Plane, History, FastForward, Calendar, Globe, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const icons: { [key: string]: React.ElementType } = {
  Hand, CaseSensitive, MessageSquare, Languages, Users, Pen, Briefcase, UtensilsCrossed, Apple, GlassWater, ShoppingBasket, Map, Bus, Plane, History, FastForward, Calendar, Globe,
};

const TopicIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = icons[name];
  if (!Icon) return <BookOpen className={className} />;
  return <Icon className={className} />;
};


const TopicNode = ({ topic, index }: { topic: Topic, index: number }) => {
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
    completed: {
      buttonClasses: 'bg-green-500 text-white border-green-700 border-b-4',
      icon: Check,
      iconClasses: 'text-white',
      popoverBorder: 'border-green-500'
    },
  };

  const currentStatus = statusInfo[topic.status];
  const isLeft = index % 4 === 1;
  const isRight = index % 4 === 3;
  
  const nodeContent = (
    <div className="relative group">
      <Button
        className={cn(
          'relative h-24 w-24 rounded-full p-0 flex items-center justify-center shadow-lg',
          currentStatus.buttonClasses
        )}
        disabled={topic.status === 'locked'}
        aria-label={topic.title}
      >
        <TopicIcon name={topic.iconName} className={cn('h-10 w-10', statusInfo[topic.status].iconClasses)} />
        {topic.status === 'active' && (
          <div className="absolute -bottom-3">
            <Star className="h-8 w-8 text-white bg-primary rounded-full p-1 border-4 border-secondary" />
          </div>
        )}
        {topic.status === 'completed' && (
          <div className="absolute -bottom-3">
            <Check className="h-8 w-8 text-white bg-green-500 rounded-full p-1 border-4 border-secondary" />
          </div>
        )}
      </Button>

      <div className={cn(
        "absolute w-44 rounded-xl bg-card p-3 shadow-lg -top-32 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2",
         currentStatus.popoverBorder
      )}>
        <p className="font-bold text-card-foreground text-center">{topic.title}</p>
        <p className="text-sm text-muted-foreground text-center">{topic.status.charAt(0).toUpperCase() + topic.status.slice(1)}</p>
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
            <Button variant="secondary" className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 rounded-xl">
              <BookOpen className="mr-2 h-5 w-5" />
              <span className="font-bold">Guidebook</span>
            </Button>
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

export default function QuestsPage() {
    const spainFlag = PlaceHolderImages.find(img => img.id === 'spain-flag');
    const [dynamicQuestsData, setDynamicQuestsData] = useState<Unit[]>(questsData);

    useEffect(() => {
        const savedProgressString = localStorage.getItem('lingolink-progress');
        if (savedProgressString) {
            const savedProgress = JSON.parse(savedProgressString);
            
            const newQuestsData = questsData.map(unit => ({
                ...unit,
                topics: unit.topics.map(topic => {
                    const progressStatus = savedProgress[topic.id]?.status;
                    if (progressStatus) {
                        return { ...topic, status: progressStatus };
                    }
                    return topic;
                })
            }));
            setDynamicQuestsData(newQuestsData);
        }
    }, []);

  return (
    <div className="flex flex-col h-full bg-secondary">
      <header className="sticky top-0 z-20 flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur-sm">
        <div className="flex items-center gap-4">
            {spainFlag && (
                <Image src={spainFlag.imageUrl} width={40} height={30} alt="Spanish Flag" className="rounded-md" data-ai-hint={spainFlag.imageHint} />
            )}
            <h1 className="text-xl font-bold">Spanish</h1>
        </div>
        <div className="flex items-center gap-4">
            <Button variant="ghost" className="rounded-full flex items-center px-3">
                <Star className="text-yellow-400 fill-yellow-400 h-6 w-6" /> <span className="ml-2 font-bold text-lg">43</span>
            </Button>
            <Button variant="ghost" className="rounded-full flex items-center px-3">
                <Sparkles className="text-blue-500 fill-blue-500 h-6 w-6" /> <span className="ml-2 font-bold text-lg">1200</span>
            </Button>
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
