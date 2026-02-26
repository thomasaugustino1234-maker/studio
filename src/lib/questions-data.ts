
export interface QuestionBase {
  id: string;
  type: 'multiple-choice' | 'fill-in-the-blank' | 'speech' | 'word-bank' | 'listening';
  prompt: string;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: 'multiple-choice';
  options: string[];
  correctAnswer: string;
}

export interface FillInTheBlankQuestion extends QuestionBase {
  type: 'fill-in-the-blank';
  sentenceParts: [string, string];
  correctAnswer: string;
}

export interface SpeechQuestion extends QuestionBase {
    type: 'speech';
    sentence: string;
}

export interface WordBankQuestion extends QuestionBase {
  type: 'word-bank';
  sentenceToTranslate: string;
  wordBank: string[];
  correctAnswer: string;
}

export interface ListeningQuestion extends QuestionBase {
  type: 'listening';
  audioUrl: string;
  options: string[];
  correctAnswer: string;
}


export type Question = MultipleChoiceQuestion | FillInTheBlankQuestion | SpeechQuestion | WordBankQuestion | ListeningQuestion;


export interface TopicQuestions {
  topicId: string;
  questions: Question[];
}

const questionsByTopicEs: TopicQuestions[] = [
  // Unit 1
  {
    topicId: 'topic-1-1-es', // Greetings
    questions: [
      { id: 'q1', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/hola--_es_es_1.mp3', options: ['Hello', 'Goodbye', 'Thank you', 'Please'], correctAnswer: 'Hello' },
      { id: 'q2', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'Thank you very much.', wordBank: ["gracias", "De", "nada", "Muchas", "Por", "favor", "."], correctAnswer: "Muchas gracias."},
      { id: 'q3', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Buenos días' },
      { id: 'q4', type: 'multiple-choice', prompt: 'How do you ask "How are you?" (informal)?', options: ['¿Qué pasa?', '¿Cómo estás?', '¿Qué tal?', '¿Cómo está usted?'], correctAnswer: '¿Cómo estás?' },
      { id: 'q5', type: 'fill-in-the-blank', prompt: "Complete the phrase for 'Nice to meet you':", sentenceParts: ["Mucho ", ""], correctAnswer: "gusto"},
      { id: 'q6', type: 'multiple-choice', prompt: 'How do you say "Goodbye" in Spanish?', options: ['Hola', 'Adiós', 'Hasta luego', 'Nos vemos'], correctAnswer: 'Adiós' },
      { id: 'q7', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/de_nada--_es_es_1.mp3', options: ['You\'re welcome', 'I\'m sorry', 'Excuse me', 'Good night'], correctAnswer: 'You\'re welcome' },
      { id: 'q8', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Por favor' },
      { id: 'q9', type: 'multiple-choice', prompt: 'How do you say "I am sorry"?', options: ['Con permiso', 'Salud', 'Lo siento', 'De nada'], correctAnswer: 'Lo siento' },
      { id: 'q10', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'See you later.', wordBank: ['Adiós', 'Hasta', 'días', 'luego', 'Buenas', 'tardes', '.'], correctAnswer: 'Hasta luego.' },
    ]
  },
  {
    topicId: 'topic-1-2-es', // The Alphabet
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: "Which letter is silent in Spanish?", options: ['J', 'H', 'Y', 'W'], correctAnswer: 'H' },
      { id: 'q2', type: 'listening', prompt: "Which word has the 'y' sound of 'll'?", audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/calle--_es_es_1.mp3', options: ["Calle", "Casa", "Cero", "Como"], correctAnswer: 'Calle' },
      { id: 'q3', type: 'multiple-choice', prompt: "The letter 'ñ' in 'español' sounds like which English combination?", options: ['n', 'gn', 'ny', 'nh'], correctAnswer: 'ny' },
      { id: 'q4', type: 'speech', prompt: "Pronounce the word for 'ham':", sentence: 'jamón' },
      { id: 'q5', type: 'multiple-choice', prompt: "In Spanish, how is the letter 'v' often pronounced?", options: ['Exactly like English "v"', 'Similar to the letter "b"', 'Like the letter "f"', 'Like the letter "w"'], correctAnswer: 'Similar to the letter "b"' },
    ]
  },
];

const questionsByTopicFr: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-fr',
    questions: [
      { id: 'q1-fr', type: 'multiple-choice', prompt: 'Comment dit-on "Hello" en français ?', options: ['Bonjour', 'Adiós', 'Merci', 'S\'il vous plaît'], correctAnswer: 'Bonjour' },
      { id: 'q2-fr', type: 'speech', prompt: 'Parlez la phrase suivante :', sentence: 'Ça va ?' },
      { id: 'q3-fr', type: 'word-bank', prompt: 'Traduisez cette phrase :', sentenceToTranslate: 'My name is...', wordBank: ["appelle", "Je", "m'"], correctAnswer: "Je m'appelle" },
    ]
  },
];
const questionsByTopicAr: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-ar',
    questions: [
      { id: 'q1-ar', type: 'multiple-choice', prompt: 'كيف تقول "Hello" بالعربية؟', options: ['مرحباً', 'Adiós', 'Merci', 'S\'il vous plaît'], correctAnswer: 'مرحباً' },
      { id: 'q2-ar', type: 'speech', prompt: 'تكلم الجملة التالية:', sentence: 'كيف حالك؟' },
    ]
  },
];
const questionsByTopicEn: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-en',
    questions: [
      { id: 'q1-en', type: 'multiple-choice', prompt: 'How do you say "Hola" in English?', options: ['Hello', 'Goodbye', 'Thank you', 'Please'], correctAnswer: 'Hello' },
      { id: 'q2-en', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'How are you?' },
    ]
  },
];
const questionsByTopicSw: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-sw',
    questions: [
      { id: 'q1-sw', type: 'multiple-choice', prompt: 'Unasemaje "Hello" kwa Kiswahili?', options: ['Jambo', 'Kwaheri', 'Asante', 'Tafadhali'], correctAnswer: 'Jambo' },
      { id: 'q2-sw', type: 'speech', prompt: 'Sema kifungu kifuatacho:', sentence: 'Habari yako?' },
    ]
  },
];

const allQuestions = {
    es: questionsByTopicEs,
    fr: questionsByTopicFr,
    ar: questionsByTopicAr,
    en: questionsByTopicEn,
    sw: questionsByTopicSw
};

export const getQuestionsByTopic = (lang: string = 'es'): TopicQuestions[] => {
    return allQuestions[lang as keyof typeof allQuestions] || allQuestions.es;
}
