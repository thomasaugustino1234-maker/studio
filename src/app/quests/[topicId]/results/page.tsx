'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getQuestsData, Topic, Unit } from '@/lib/quests-data';
import { Question, ListeningQuestion } from '@/lib/questions-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Target, Repeat, Star, ShieldAlert, Award, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IncorrectAnswer {
    question: Question;
    selectedAnswer: string;
}

interface QuizResults {
    totalQuestions: number;
    correctAnswers: number;
    incorrectAnswers: IncorrectAnswer[];
    topicId: string;
}

const TROPHY_SOUND_URL = 'https://actions.google.com/sounds/v1/achievements/achievement_fanfare.ogg';

export default function ResultsPage() {
    const router = useRouter();
    const params = useParams();
    const { topicId } = params;

    const [results, setResults] = useState<QuizResults | null>(null);
    const [topic, setTopic] = useState<Topic | null>(null);
    const [unit, setUnit] = useState<Unit | null>(null);
    const [performance, setPerformance] = useState<'green' | 'yellow' | 'red' | null>(null);
    const [xpEarned, setXpEarned] = useState(0);
    const [isPerfect, setIsPerfect] = useState(false);
    const trophySoundRef = useRef<HTMLAudioElement | null>(null);


    useEffect(() => {
        trophySoundRef.current = new Audio(TROPHY_SOUND_URL);
        trophySoundRef.current.load();
        
        const storedResults = sessionStorage.getItem('quizResults');
        if (storedResults) {
            const parsedResults: QuizResults = JSON.parse(storedResults);

            if (parsedResults.topicId !== topicId) {
                router.replace(`/quests`);
                return;
            }

            setResults(parsedResults);
            const calculatedXp = parsedResults.correctAnswers * 10;
            setXpEarned(calculatedXp);

            const accuracy = parsedResults.totalQuestions > 0 ? Math.round((parsedResults.correctAnswers / parsedResults.totalQuestions) * 100) : 0;
            const performanceColor = accuracy >= 80 ? 'green' : accuracy >= 60 ? 'yellow' : 'red';
            setPerformance(performanceColor);
            
            const isPerfectScore = accuracy === 100;
            if (isPerfectScore) {
                setIsPerfect(true);
                trophySoundRef.current?.play();
            }
            
            const storedCourse = localStorage.getItem('lingolink-course');
            const course = storedCourse ? JSON.parse(storedCourse) : { id: 'es' };
            const questsData = getQuestsData(course.id);

            let foundTopic: Topic | undefined;
            let foundUnit: Unit | undefined;
            for (const u of questsData) {
                const t = u.topics.find((t) => t.id === parsedResults.topicId);
                if (t) {
                    foundTopic = t;
                    foundUnit = u;
                    break;
                }
            }

            if (foundTopic && foundUnit) {
                setTopic(foundTopic);
                setUnit(foundUnit);

                // Update localStorage progress
                const savedProgressString = localStorage.getItem('lingolink-progress');
                const savedProgress = savedProgressString ? JSON.parse(savedProgressString) : { topics: {}, activity: [] };
                
                if (!savedProgress.topics) savedProgress.topics = {};
                if (!savedProgress.activity) savedProgress.activity = [];

                // 1. Update topic status
                const performanceStatus = `completed-${performanceColor}`;
                savedProgress.topics[topicId as string] = { status: performanceStatus };

                // 2. Update activity log with XP
                const todayISO = new Date().toISOString().split('T')[0];
                const activityToday = savedProgress.activity.find(a => a.date === todayISO);
                
                if (activityToday) {
                    activityToday.xp += calculatedXp;
                } else {
                    savedProgress.activity.push({ date: todayISO, xp: calculatedXp });
                }

                // 3. Unlock next topic if performance is not 'red'
                if (performanceColor !== 'red') {
                    const currentUnitIndex = questsData.findIndex(u => u.id === foundUnit!.id);
                    const currentTopicIndex = foundUnit!.topics.findIndex(t => t.id === topicId);
                    
                    if (currentUnitIndex !== -1 && currentTopicIndex !== -1) {
                         const currentUnit = questsData[currentUnitIndex];
                        if (currentTopicIndex + 1 < currentUnit.topics.length) {
                            const nextTopic = currentUnit.topics[currentTopicIndex + 1];
                            if (!savedProgress.topics[nextTopic.id] || savedProgress.topics[nextTopic.id]?.status === 'locked') {
                                savedProgress.topics[nextTopic.id] = { status: 'active' };
                            }
                        } else if (currentUnitIndex + 1 < questsData.length) {
                            const nextUnit = questsData[currentUnitIndex + 1];
                            if (nextUnit.topics.length > 0) {
                                const nextTopic = nextUnit.topics[0];
                                if (!savedProgress.topics[nextTopic.id] || savedProgress.topics[nextTopic.id]?.status === 'locked') {
                                    savedProgress.topics[nextTopic.id] = { status: 'active' };
                                }
                            }
                        }
                    }
                }
                
                // 4. Update trophy status
                if (isPerfectScore) {
                    savedProgress.hasTrophy = true;
                }
                
                localStorage.setItem('lingolink-progress', JSON.stringify(savedProgress));

            } else {
                router.replace(`/quests`);
            }

        } else {
            router.replace(`/quests`);
        }
    }, [router, topicId]);

    if (!results || !topic || !unit || !performance) {
        return (
            <div className="flex h-screen items-center justify-center bg-secondary">
                <div className="text-center">
                    <p className="text-muted-foreground">Loading results...</p>
                </div>
            </div>
        );
    }

    const { totalQuestions, correctAnswers, incorrectAnswers } = results;
    const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

    const getPerformanceInfo = () => {
        switch (performance) {
            case 'green':
                return {
                    message: "Great job!",
                    icon: Award,
                    iconColor: "text-green-500",
                    cardClass: "bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700",
                };
            case 'yellow':
                return {
                    message: "Good effort!",
                    icon: Award,
                    iconColor: "text-yellow-500",
                    cardClass: "bg-yellow-100 dark:bg-yellow-900/30 border-yellow-300 dark:border-yellow-700",
                };
            case 'red':
            default:
                return {
                    message: "Keep practicing!",
                    icon: ShieldAlert,
                    iconColor: "text-red-500",
                    cardClass: "bg-red-100 dark:bg-red-900/30 border-red-300 dark:border-red-700",
                };
        }
    };

    const performanceInfo = getPerformanceInfo();

    return (
        <div className="flex flex-col h-screen bg-secondary text-foreground">
            <header className="p-4 flex items-center justify-center border-b relative bg-background">
                <h1 className="text-2xl font-bold">Lesson Complete!</h1>
            </header>
            <main className="flex-1 overflow-y-auto p-4 sm:p-6">
                <div className="max-w-2xl mx-auto">
                    {isPerfect ? (
                        <Card className="text-center p-6 rounded-3xl mb-6 bg-yellow-100 border-yellow-300 animate-trophy-in">
                            <Trophy className="w-20 h-20 mx-auto text-yellow-500" fill="currentColor"/>
                            <h2 className="text-3xl font-bold mt-4">PERFECT!</h2>
                            <p className="text-muted-foreground mb-6">You've earned a Golden Trophy!</p>
                        </Card>
                    ) : (
                         <Card className={cn("text-center p-6 rounded-3xl mb-6", performanceInfo.cardClass)}>
                             <performanceInfo.icon className={cn("w-16 h-16 mx-auto mb-4", performanceInfo.iconColor)} />
                             <h2 className="text-3xl font-bold mb-2">{performanceInfo.message}</h2>
                             <p className="text-muted-foreground">You've completed "{topic.title}" from Unit {unit.unitNumber}.</p>
                         </Card>
                    )}

                    <Card className="rounded-3xl mb-6 bg-card">
                         <CardContent className="p-6">
                            <div className="grid grid-cols-2 gap-4 text-left">
                                <Card className="bg-secondary/50 p-4 rounded-2xl">
                                    <CardHeader className="p-0 mb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                            <Target className="w-4 h-4"/> Accuracy
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0">
                                        <p className="text-3xl font-bold">{accuracy}%</p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-secondary/50 p-4 rounded-2xl">
                                    <CardHeader className="p-0 mb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                            <Star className="w-4 h-4"/> Total XP
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0">
                                        <p className="text-3xl font-bold">+{xpEarned}</p>
                                    </CardContent>
                                </Card>
                            </div>
                         </CardContent>
                    </Card>

                    {incorrectAnswers.length > 0 && (
                        <Card className="bg-card rounded-3xl p-6 mb-6">
                             <h3 className="text-xl font-bold mb-4">Mistakes to review ({incorrectAnswers.length})</h3>
                             <div className="space-y-4">
                                {incorrectAnswers.map(({ question, selectedAnswer }, index) => (
                                    <div key={index} className="p-4 bg-secondary rounded-xl">
                                        <p className="font-semibold text-muted-foreground mb-2">{question.prompt}</p>
                                        <div className="flex items-center gap-2 text-sm">
                                            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" /> 
                                            <p className="text-red-500 font-semibold line-through">{selectedAnswer}</p>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm mt-1">
                                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                            <p className="text-green-500 font-semibold">{(question as Exclude<Question, { type: 'speech' }>).correctAnswer}</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </Card>
                    )}
                </div>
            </main>
             <footer className="p-4 border-t bg-background">
                <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4">
                    <Button variant="outline" size="lg" className="h-14 text-lg rounded-2xl" onClick={() => router.push(`/quests/${topicId}`)}>
                        <Repeat className="mr-2 h-5 w-5" />
                        Try again
                    </Button>
                    <Button 
                        size="lg" 
                        className="h-14 text-lg rounded-2xl" 
                        onClick={() => router.push(`/quests?completed=${topicId}&performance=${performance}`)}
                        disabled={performance === 'red'}
                    >
                        Continue
                    </Button>
                </div>
            </footer>
        </div>
    );
}
