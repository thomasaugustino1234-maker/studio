'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { questsData, Unit, Topic } from '@/lib/quests-data';
import { questionsByTopic, Question } from '@/lib/questions-data';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

// URLs for the sound effects
const CORRECT_SOUND_URL = 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_289689a740.mp3';
const INCORRECT_SOUND_URL = 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c3919f3f9e.mp3';

interface IncorrectAnswer {
    question: Question;
    selectedAnswer: string;
}

export default function TopicPage() {
  const router = useRouter();
  const params = useParams();
  const { topicId } = params;

  const { topic, unit } = useMemo(() => {
    let foundTopic: Topic | undefined;
    let foundUnit: Unit | undefined;

    for (const u of questsData) {
      foundTopic = u.topics.find((t) => t.id === topicId);
      if (foundTopic) {
        foundUnit = u;
        break;
      }
    }
    return { topic: foundTopic, unit: foundUnit };
  }, [topicId]);

  const topicQuestions = useMemo(
    () => questionsByTopic.find((tq) => tq.topicId === topicId)?.questions || [],
    [topicId]
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState<IncorrectAnswer[]>([]);

  const correctSoundRef = useRef<HTMLAudioElement | null>(null);
  const incorrectSoundRef = useRef<HTMLAudioElement | null>(null);

  // Initialize and preload audio on the client side to prevent hydration errors
  useEffect(() => {
    correctSoundRef.current = new Audio(CORRECT_SOUND_URL);
    incorrectSoundRef.current = new Audio(INCORRECT_SOUND_URL);
    correctSoundRef.current.load();
    incorrectSoundRef.current.load();
  }, []);

  if (!topic || !unit) {
    return (
      <div className="flex h-screen items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Topic not found</h1>
          <p className="text-muted-foreground">This learning topic could not be found.</p>
          <Button onClick={() => router.push('/quests')} className="mt-4">Go back to Quests</Button>
        </div>
      </div>
    );
  }
  
  if (topicQuestions.length === 0) {
      return (
      <div className="flex h-screen items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Coming Soon!</h1>
          <p className="text-muted-foreground">Questions for "{topic.title}" are being prepared.</p>
          <Button onClick={() => router.push('/quests')} className="mt-4">Back to Quests</Button>
        </div>
      </div>
    );
  }

  const currentQuestion: Question = topicQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / topicQuestions.length) * 100;

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer) return; // Already answered
    setSelectedAnswer(answer);
    const correct = answer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    if(correct) {
        setCorrectAnswers(c => c + 1);
        correctSoundRef.current?.play();
    } else {
        incorrectSoundRef.current?.play();
        setIncorrectAnswers(prev => [...prev, { question: currentQuestion, selectedAnswer: answer }]);
    }
  };

  const handleContinue = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    if (currentQuestionIndex < topicQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Lesson finished - navigate to results page
      const results = {
        totalQuestions: topicQuestions.length,
        correctAnswers: correctAnswers,
        incorrectAnswers: incorrectAnswers,
        topicId: topicId as string,
      };
      sessionStorage.setItem('quizResults', JSON.stringify(results));
      router.push(`/quests/${topicId}/results`); 
    }
  };

  return (
    <div className="flex flex-col h-screen bg-secondary">
      <header className="p-4 flex items-center gap-4 border-b">
        <Button variant="ghost" size="icon" onClick={() => router.push('/quests')}>
          <X className="h-6 w-6 text-muted-foreground" />
        </Button>
        <Progress value={progress} className="h-3" />
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">{currentQuestion.question}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                    const isSelected = selectedAnswer === option;
                    const isCorrectAnswer = option === currentQuestion.correctAnswer;
                    
                    return (
                        <Button
                            key={option}
                            onClick={() => handleAnswerSelect(option)}
                            className={cn(
                                "h-auto text-lg py-4 whitespace-normal justify-start text-left",
                                "border-b-4 text-card-foreground",
                                !selectedAnswer && "border-gray-300 bg-card hover:bg-muted",
                                selectedAnswer && isCorrectAnswer && "bg-green-500 border-green-700 text-white hover:bg-green-500",
                                selectedAnswer && isSelected && !isCorrectAnswer && "bg-red-500 border-red-700 text-white hover:bg-red-500",
                                selectedAnswer && !isSelected && !isCorrectAnswer && "bg-card border-gray-300 text-muted-foreground opacity-50"
                            )}
                            disabled={!!selectedAnswer}
                        >
                            {option}
                        </Button>
                    );
                })}
            </div>
        </div>
      </main>
      {selectedAnswer !== null && (
        <div className={cn(
            "p-4 border-t-2",
            isCorrect ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500"
        )}>
            <div className="max-w-2xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-4 font-bold">
                    {isCorrect ? (
                        <CheckCircle className="h-10 w-10 text-green-500" />
                    ) : (
                        <XCircle className="h-10 w-10 text-red-500" />
                    )}
                    <span className={cn("text-xl", isCorrect ? "text-green-500" : "text-red-500")}>
                        {isCorrect ? "Correct!" : "Incorrect!"}
                    </span>
                </div>
                <Button onClick={handleContinue} className={cn(isCorrect ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600", "text-white text-lg font-bold px-8 py-6 rounded-2xl border-b-4", isCorrect ? "border-green-700" : "border-red-700")}>
                    Continue
                </Button>
            </div>
        </div>
      )}
    </div>
  );
}
