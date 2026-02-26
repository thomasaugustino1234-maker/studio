'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getQuestsData, Unit, Topic } from '@/lib/quests-data';
import { getQuestionsByTopic, Question, MultipleChoiceQuestion, FillInTheBlankQuestion, SpeechQuestion, WordBankQuestion, ListeningQuestion } from '@/lib/questions-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, X, Mic, RotateCcw, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const CORRECT_SOUND_URL = 'https://actions.google.com/sounds/v1/positive/success_bell.ogg';
const INCORRECT_SOUND_URL = 'https://actions.google.com/sounds/v1/negative/failure_notification.ogg';


interface IncorrectAnswer {
    question: Question;
    selectedAnswer: string;
}

const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

export default function TopicPage() {
  const router = useRouter();
  const params = useParams();
  const { topicId } = params;
  
  const [currentCourse, setCurrentCourse] = useState({ id: 'es' });
  const [topic, setTopic] = useState<Topic | null>(null);
  const [unit, setUnit] = useState<Unit | null>(null);
  const [topicQuestions, setTopicQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selection, setSelection] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState<IncorrectAnswer[]>([]);
  
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const [builtSentence, setBuiltSentence] = useState<{ word: string; index: number }[]>([]);
  const [shuffledWordBank, setShuffledWordBank] = useState<{ word: string; index: number }[]>([]);

  const correctSoundRef = useRef<HTMLAudioElement | null>(null);
  const incorrectSoundRef = useRef<HTMLAudioElement | null>(null);
  const listeningAudioRef = useRef<HTMLAudioElement | null>(null);


  useEffect(() => {
    const storedCourse = localStorage.getItem('lingolink-course');
    const course = storedCourse ? JSON.parse(storedCourse) : { id: 'es' };
    setCurrentCourse(course);

    const quests = getQuestsData(course.id);
    let foundTopic: Topic | undefined;
    let foundUnit: Unit | undefined;

    for (const u of quests) {
        const t = u.topics.find((t) => t.id === topicId);
        if (t) {
            foundTopic = t;
            foundUnit = u;
            break;
        }
    }
    setTopic(foundTopic || null);
    setUnit(foundUnit || null);

    if (foundTopic) {
        const questionsData = getQuestionsByTopic(course.id);
        const questionsForTopic = questionsData.find((tq) => tq.topicId === foundTopic!.id)?.questions || [];
        setTopicQuestions(questionsForTopic);
        setCurrentQuestion(questionsForTopic[0] || null);
    }
  }, [topicId]);

  useEffect(() => {
    correctSoundRef.current = new Audio(CORRECT_SOUND_URL);
    incorrectSoundRef.current = new Audio(INCORRECT_SOUND_URL);
    listeningAudioRef.current = new Audio();
    
    correctSoundRef.current.load();
    incorrectSoundRef.current.load();
    
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'es-ES';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognition.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript;
        setSelection(transcript);
      };
      recognition.onerror = (event) => {
        if (event.error !== 'no-speech') {
          console.error("Speech recognition error", event.error);
        }
        setIsListening(false);
      };
      recognitionRef.current = recognition;
    }

  }, []);
  
  useEffect(() => {
    setCurrentQuestion(topicQuestions[currentQuestionIndex] || null);
  }, [currentQuestionIndex, topicQuestions]);

  useEffect(() => {
    if (currentQuestion) {
        if (currentQuestion.type === 'word-bank') {
            const q = currentQuestion as WordBankQuestion;
            const indexedBank = q.wordBank.map((word, index) => ({ word, index }));
            setShuffledWordBank(shuffleArray(indexedBank));
            setBuiltSentence([]);
        }
    }
  }, [currentQuestion]);
  
  useEffect(() => {
    if (currentQuestion?.type === 'word-bank') {
        const sentence = builtSentence.map(item => item.word).join(' ');
        setSelection(sentence.length > 0 ? sentence : null);
    }
  }, [builtSentence, currentQuestion]);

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
  
  if (topicQuestions.length === 0 || !currentQuestion) {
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

  const progress = ((currentQuestionIndex) / topicQuestions.length) * 100;

  const handleCheck = () => {
    if (hasChecked) { // "Continue" button was clicked
        setHasChecked(false);
        setSelection(null);
        setIsCorrect(null);
        setBuiltSentence([]);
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
        return;
    }
    
    if (!selection) return;

    let correct = false;
    let answer = '';
    if (currentQuestion.type === 'speech') {
        answer = (currentQuestion as SpeechQuestion).sentence;
    } else {
        answer = (currentQuestion as (MultipleChoiceQuestion | FillInTheBlankQuestion | WordBankQuestion | ListeningQuestion)).correctAnswer;
    }

    const normalizedSelection = selection.trim().toLowerCase().replace(/[.?!,¿]/g, '').replace(/\s\s+/g, ' ');
    const normalizedAnswer = answer.trim().toLowerCase().replace(/[.?!,¿]/g, '').replace(/\s\s+/g, ' ');
    
    if (normalizedSelection === normalizedAnswer) {
        correct = true;
    }
    
    setHasChecked(true);
    setIsCorrect(correct);
    if(correct) {
        setCorrectAnswers(c => c + 1);
        correctSoundRef.current?.play();
    } else {
        incorrectSoundRef.current?.play();
        setIncorrectAnswers(prev => [...prev, { question: currentQuestion, selectedAnswer: selection }]);
    }
  };
  
  const handleSelectFromBank = (item: { word: string; index: number }) => {
    if (hasChecked) return;
    setBuiltSentence(prev => [...prev, item]);
  };

  const handleDeselectFromSentence = (item: { word: string; index: number }) => {
    if (hasChecked) return;
    setBuiltSentence(prev => prev.filter(w => w.index !== item.index));
  };
  
  const handleReset = () => {
    if (hasChecked || currentQuestion.type !== 'word-bank') return;
    setBuiltSentence([]);
  };
  
  const renderQuestion = () => {
    switch(currentQuestion.type) {
        case 'listening': {
            const q = currentQuestion as ListeningQuestion;
            const playAudio = () => {
                if (listeningAudioRef.current) {
                    listeningAudioRef.current.src = q.audioUrl;
                    listeningAudioRef.current.play().catch(e => console.error("Error playing audio:", e));
                }
            }
            return (
                <div className="flex flex-col items-center space-y-8">
                    <Button size="icon" className="h-28 w-28 rounded-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={playAudio}>
                        <Volume2 className="h-12 w-12" />
                    </Button>
                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
                        {q.options.map((option) => {
                            const isSelected = selection === option;
                            const isCorrectAnswer = option === q.correctAnswer;
                            return (
                                <Button
                                    key={option}
                                    onClick={() => setSelection(option)}
                                    className={cn(
                                        "h-auto text-lg py-4 whitespace-normal justify-start text-left",
                                        "border-b-4 text-card-foreground",
                                        !hasChecked && `border-gray-300 bg-card ${isSelected ? 'bg-secondary border-primary' : 'hover:bg-muted'}`,
                                        hasChecked && isCorrectAnswer && "bg-green-500 border-green-700 text-white hover:bg-green-500",
                                        hasChecked && isSelected && !isCorrectAnswer && "bg-red-500 border-red-700 text-white hover:bg-red-500",
                                        hasChecked && !isSelected && !isCorrectAnswer && "bg-card border-gray-300 text-muted-foreground opacity-50"
                                    )}
                                    disabled={hasChecked}
                                >
                                    {option}
                                </Button>
                            );
                        })}
                    </div>
                </div>
            )
        }
        case 'multiple-choice': {
            const q = currentQuestion as MultipleChoiceQuestion;
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {q.options.map((option) => {
                        const isSelected = selection === option;
                        const isCorrectAnswer = option === q.correctAnswer;
                        return (
                            <Button
                                key={option}
                                onClick={() => setSelection(option)}
                                className={cn(
                                    "h-auto text-lg py-4 whitespace-normal justify-start text-left",
                                    "border-b-4 text-card-foreground",
                                    !hasChecked && `border-gray-300 bg-card ${isSelected ? 'bg-secondary border-primary' : 'hover:bg-muted'}`,
                                    hasChecked && isCorrectAnswer && "bg-green-500 border-green-700 text-white hover:bg-green-500",
                                    hasChecked && isSelected && !isCorrectAnswer && "bg-red-500 border-red-700 text-white hover:bg-red-500",
                                    hasChecked && !isSelected && !isCorrectAnswer && "bg-card border-gray-300 text-muted-foreground opacity-50"
                                )}
                                disabled={hasChecked}
                            >
                                {option}
                            </Button>
                        );
                    })}
                </div>
            )
        }
        case 'fill-in-the-blank': {
            const q = currentQuestion as FillInTheBlankQuestion;
            const isCorrectAnswer = selection === q.correctAnswer;
            return (
                 <div className="flex items-center justify-center gap-2 text-2xl">
                    <span>{q.sentenceParts[0]}</span>
                    <Input 
                        type="text" 
                        value={selection || ''}
                        onChange={(e) => setSelection(e.target.value)}
                        placeholder="Type here"
                        className={cn(
                            "w-40 text-2xl h-14 text-center",
                            hasChecked && (isCorrectAnswer ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500")
                        )}
                        disabled={hasChecked}
                        autoFocus
                    />
                    <span>{q.sentenceParts[1]}</span>
                </div>
            )
        }
        case 'speech': {
            const q = currentQuestion as SpeechQuestion;
            return (
                <div className="text-center space-y-6">
                    <p className="text-3xl font-bold">{q.sentence}</p>
                    <Button 
                        size="icon" 
                        className={cn("h-24 w-24 rounded-full", isListening && "animate-pulse bg-red-500")}
                        onClick={() => recognitionRef.current?.start()}
                        disabled={isListening || hasChecked}
                    >
                        <Mic className="h-10 w-10" />
                    </Button>
                    <p className="h-8 text-muted-foreground text-lg">{selection || (isListening ? "Listening..." : "Tap the mic to speak")}</p>
                </div>
            )
        }
        case 'word-bank': {
            const q = currentQuestion as WordBankQuestion;
            return (
                <div className="flex flex-col items-center space-y-6 text-center">
                    <p className="text-xl text-muted-foreground">{q.sentenceToTranslate}</p>
                    
                    <div className="min-h-[60px] w-full max-w-lg border-b-2 border-dashed flex flex-wrap items-center justify-center gap-2 p-2">
                      {builtSentence.map((item) => (
                        <Button 
                            key={`selected-${item.index}`} 
                            onClick={() => handleDeselectFromSentence(item)} 
                            variant="outline" 
                            className={cn(
                                "text-lg bg-card shadow-sm",
                                hasChecked && "cursor-not-allowed"
                            )}
                            disabled={hasChecked}
                         >
                          {item.word}
                        </Button>
                      ))}
                    </div>

                    <div className="w-full max-w-lg flex flex-wrap items-center justify-center gap-2">
                      {shuffledWordBank.map((item) => {
                        const isSelected = builtSentence.some(i => i.index === item.index);
                         return (
                            <Button 
                                key={`bank-${item.index}`} 
                                onClick={() => handleSelectFromBank(item)} 
                                variant="outline" 
                                className={cn(
                                    "text-lg bg-card shadow-sm transition-all", 
                                    isSelected && "opacity-0 invisible scale-50"
                                )}
                                disabled={hasChecked || isSelected}
                            >
                                {item.word}
                            </Button>
                         )
                      })}
                    </div>
                </div>
            );
        }
        default:
            return <p>Unsupported question type</p>;
    }
  }


  return (
    <div className="flex flex-col h-screen bg-secondary">
      <header className="p-4 flex items-center gap-4 border-b bg-background">
        <Button variant="ghost" size="icon" onClick={() => router.push('/quests')}>
          <X className="h-6 w-6 text-muted-foreground" />
        </Button>
        <Progress value={progress} className="h-3" />
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">{currentQuestion.prompt}</h2>
            {renderQuestion()}
        </div>
      </main>
      
      <div className={cn(
            "p-4 border-t-2 bg-secondary",
            hasChecked && isCorrect && "bg-green-100 border-green-500",
            hasChecked && !isCorrect && "bg-red-100 border-red-500"
        )}>
            <div className="max-w-2xl mx-auto flex items-center justify-between">
                {hasChecked ? (
                    <div className="flex items-center gap-4 font-bold">
                        {isCorrect ? (
                            <CheckCircle className="h-10 w-10 text-green-500" />
                        ) : (
                            <XCircle className="h-10 w-10 text-red-500" />
                        )}
                        <div className="flex flex-col">
                             <span className={cn("text-xl", isCorrect ? "text-green-500" : "text-red-500")}>
                                {isCorrect ? "Correct!" : "Incorrect!"}
                            </span>
                            {!isCorrect && currentQuestion.type !== 'speech' && (
                                <p className="text-sm font-medium text-muted-foreground">Correct answer: <span className="font-bold text-foreground">{(currentQuestion as (MultipleChoiceQuestion | FillInTheBlankQuestion | WordBankQuestion | ListeningQuestion)).correctAnswer}</span></p>
                            )}
                             {!isCorrect && currentQuestion.type === 'speech' && (
                                <p className="text-sm font-medium text-muted-foreground">You said: <span className="font-bold text-foreground">{selection}</span></p>
                            )}
                        </div>
                    </div>
                ) : (
                    currentQuestion.type === 'word-bank' ? (
                       <Button variant="ghost" onClick={handleReset} className="text-muted-foreground hover:text-foreground">
                            <RotateCcw className="mr-2 h-4 w-4" />
                            Reset
                        </Button>
                    ) : (
                       <div className="w-24"></div> // placeholder
                    )
                )}
                <Button 
                    onClick={handleCheck} 
                    disabled={!selection && !hasChecked}
                    className={cn(
                        "text-white text-lg font-bold px-8 py-6 rounded-2xl border-b-4",
                        !hasChecked && "bg-primary hover:bg-primary/90 border-purple-800",
                        hasChecked && isCorrect && "bg-green-500 hover:bg-green-600 border-green-700",
                        hasChecked && !isCorrect && "bg-red-500 hover:bg-red-600 border-red-700"
                     )}
                >
                    {hasChecked ? "Continue" : "Check"}
                </Button>
            </div>
        </div>
    </div>
  );
}
