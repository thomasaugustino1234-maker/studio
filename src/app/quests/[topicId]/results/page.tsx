'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { questsData, Topic, Unit } from '@/lib/quests-data';
import { Question } from '@/lib/questions-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Target, Repeat, Star } from 'lucide-react';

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

export default function ResultsPage() {
    const router = useRouter();
    const params = useParams();
    const { topicId } = params;

    const [results, setResults] = useState<QuizResults | null>(null);
    const [topic, setTopic] = useState<Topic | null>(null);
    const [unit, setUnit] = useState<Unit | null>(null);

    useEffect(() => {
        const storedResults = sessionStorage.getItem('quizResults');
        if (storedResults) {
            const parsedResults: QuizResults = JSON.parse(storedResults);

            if (parsedResults.topicId !== topicId) {
                router.replace(`/quests`);
                return;
            }

            setResults(parsedResults);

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

                // Update progress in localStorage
                const savedProgressString = localStorage.getItem('lingolink-progress');
                const savedProgress = savedProgressString ? JSON.parse(savedProgressString) : {};

                let currentUnitIndex = -1;
                let currentTopicIndex = -1;

                questsData.forEach((unit, uIndex) => {
                    const tIndex = unit.topics.findIndex(t => t.id === topicId);
                    if (tIndex !== -1) {
                        currentUnitIndex = uIndex;
                        currentTopicIndex = tIndex;
                    }
                });

                if (currentUnitIndex !== -1 && currentTopicIndex !== -1) {
                    // Update current topic to completed
                    savedProgress[topicId as string] = { status: 'completed' };

                    // Find and unlock next topic
                    const currentUnit = questsData[currentUnitIndex];
                    if (currentTopicIndex + 1 < currentUnit.topics.length) {
                        // Next topic is in the same unit
                        const nextTopic = currentUnit.topics[currentTopicIndex + 1];
                        if (savedProgress[nextTopic.id]?.status !== 'completed') {
                            savedProgress[nextTopic.id] = { status: 'active' };
                        }
                    } else if (currentUnitIndex + 1 < questsData.length) {
                        // Next topic is in the next unit
                        const nextUnit = questsData[currentUnitIndex + 1];
                        if (nextUnit.topics.length > 0) {
                            const nextTopic = nextUnit.topics[0];
                            if (savedProgress[nextTopic.id]?.status !== 'completed') {
                                savedProgress[nextTopic.id] = { status: 'active' };
                            }
                        }
                    }
                    localStorage.setItem('lingolink-progress', JSON.stringify(savedProgress));
                }

            } else {
                router.replace(`/quests`);
            }

        } else {
            // No results in storage, redirect
            router.replace(`/quests`);
        }
    }, [router, topicId]);

    if (!results || !topic || !unit) {
        return (
            <div className="flex h-screen items-center justify-center bg-secondary">
                <div className="text-center">
                    <p className="text-muted-foreground">Loading results...</p>
                </div>
            </div>
        );
    }

    const { totalQuestions, correctAnswers, incorrectAnswers } = results;
    const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
    const xpEarned = correctAnswers * 10; // 10 XP per correct answer

    const getPerformanceMessage = () => {
        if (accuracy === 100) return "Perfect!";
        if (accuracy >= 80) return "Great job!";
        if (accuracy >= 60) return "Good effort!";
        return "Keep practicing!";
    };

    return (
        <div className="flex flex-col h-screen bg-secondary text-foreground">
            <header className="p-4 flex items-center justify-center border-b relative bg-background">
                <h1 className="text-2xl font-bold">Lesson Complete!</h1>
            </header>
            <main className="flex-1 overflow-y-auto p-4 sm:p-6">
                <div className="max-w-2xl mx-auto">
                    <Card className="text-center p-6 rounded-3xl mb-6 bg-card">
                         <Star className="w-16 h-16 text-yellow-400 fill-yellow-400 mx-auto mb-4" />
                         <h2 className="text-3xl font-bold mb-2">{getPerformanceMessage()}</h2>
                         <p className="text-muted-foreground mb-6">You've completed "{topic.title}" from Unit {unit.unitNumber}.</p>

                         <div className="grid grid-cols-2 gap-4 text-left">
                            <Card className="bg-secondary p-4 rounded-2xl">
                                <CardHeader className="p-0 mb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                        <Target className="w-4 h-4"/> Accuracy
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-0">
                                    <p className="text-3xl font-bold">{accuracy}%</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-secondary p-4 rounded-2xl">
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
                    </Card>

                    {incorrectAnswers.length > 0 && (
                        <Card className="bg-card rounded-3xl p-6 mb-6">
                             <h3 className="text-xl font-bold mb-4">Mistakes to review ({incorrectAnswers.length})</h3>
                             <div className="space-y-4">
                                {incorrectAnswers.map(({ question, selectedAnswer }, index) => (
                                    <div key={index} className="p-4 bg-secondary rounded-xl">
                                        <p className="font-semibold text-muted-foreground mb-2">{question.question}</p>
                                        <div className="flex items-center gap-2 text-sm">
                                            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" /> 
                                            <p className="text-red-500 font-semibold line-through">{selectedAnswer}</p>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm mt-1">
                                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                            <p className="text-green-500 font-semibold">{question.correctAnswer}</p>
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
                    <Button size="lg" className="h-14 text-lg rounded-2xl" onClick={() => router.push('/quests')}>
                        Continue
                    </Button>
                </div>
            </footer>
        </div>
    );
}
