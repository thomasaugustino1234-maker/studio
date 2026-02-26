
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
      { id: 'q1-fr', type: 'multiple-choice', prompt: 'Comment dit-on "Hello" en français ?', options: ['Bonjour', 'Au revoir', 'Merci', 'Oui'], correctAnswer: 'Bonjour' },
      { id: 'q2-fr', type: 'speech', prompt: 'Parlez la phrase suivante :', sentence: 'Ça va ?' },
      { id: 'q3-fr', type: 'word-bank', prompt: 'Traduisez cette phrase :', sentenceToTranslate: 'My name is Marie.', wordBank: ["appelle", "Je", "m'", "Marie", "."], correctAnswer: "Je m'appelle Marie." },
      { id: 'q4-fr', type: 'listening', prompt: 'Que entendez-vous?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/merci--_fr_fr_1.mp3', options: ['Please', 'Thank you', 'Excuse me', 'Goodbye'], correctAnswer: 'Thank you' },
      { id: 'q5-fr', type: 'multiple-choice', prompt: 'Comment dit-on "Goodbye" en français ?', options: ['Salut', 'Bonjour', 'Au revoir', 'Bonsoir'], correctAnswer: 'Au revoir' },
      { id: 'q6-fr', type: 'fill-in-the-blank', prompt: "Complétez la phrase pour 'Yes, please':", sentenceParts: ["Oui, s'il vous ", ""], correctAnswer: "plaît"},
      { id: 'q7-fr', type: 'multiple-choice', prompt: 'What does "Comment allez-vous ?" mean?', options: ['What is your name?', 'How are you?', 'Where are you from?', 'How old are you?'], correctAnswer: 'How are you?' },
      { id: 'q8-fr', type: 'speech', prompt: 'Parlez la phrase suivante :', sentence: 'Enchanté' },
    ]
  },
  {
    topicId: 'topic-1-2-fr', // L'alphabet
    questions: [
      { id: 'q1-fr-alpha', type: 'multiple-choice', prompt: 'How is the letter "H" pronounced in French?', options: ['It is silent', 'Like in "hat"', 'Like "ash"', 'Like the "ch" in "loch"'], correctAnswer: 'It is silent' },
      { id: 'q2-fr-alpha', type: 'speech', prompt: 'Pronounce the French word for "water":', sentence: 'eau' },
      { id: 'q3-fr-alpha', type: 'listening', prompt: 'Which word contains the "é" sound?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/the--_fr_fr_1.mp3', options: ['Thé', 'Tu', 'Très', 'Tout'], correctAnswer: 'Thé' },
      { id: 'q4-fr-alpha', type: 'multiple-choice', prompt: 'The combination "oi" in French sounds like...', options: ['oy', 'ee', 'wa', 'oh'], correctAnswer: 'wa' },
      { id: 'q5-fr-alpha', type: 'multiple-choice', prompt: 'Which letter is NOT typically pronounced at the end of a French word?', options: ['a', 'r', 'e', 's'], correctAnswer: 's' },
    ]
  },
  {
    topicId: 'topic-1-3-fr', // Phrases courantes
    questions: [
        { id: 'q1-fr-phrase', type: 'word-bank', prompt: 'Traduisez cette phrase :', sentenceToTranslate: "I don't understand.", wordBank: ["comprends", "ne", "pas", "Je", "."], correctAnswer: "Je ne comprends pas." },
        { id: 'q2-fr-phrase', type: 'multiple-choice', prompt: 'How do you ask "How much is it?"', options: ["C'est combien ?", "Quelle heure est-il ?", "Où sont les toilettes ?", "Parlez-vous anglais ?"], correctAnswer: "C'est combien ?" },
        { id: 'q3-fr-phrase', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Je voudrais un café' },
        { id: 'q4-fr-phrase', type: 'fill-in-the-blank', prompt: "Complete the phrase for 'I am lost':", sentenceParts: ["Je suis ", ""], correctAnswer: "perdu"},
        { id: 'q5-fr-phrase', type: 'listening', prompt: 'What question is being asked?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/quelle_heure_est_il--_fr_fr_1.mp3', options: ["What's your name?", "How much is it?", "What time is it?", "Where is the bathroom?"], correctAnswer: "What time is it?" },
    ]
  },
  {
      topicId: 'topic-1-4-fr', // Verbes de base
      questions: [
          { id: 'q1-fr-verb', type: 'multiple-choice', prompt: 'What is the "we" form of the verb "être" (to be)?', options: ["sommes", "sont", "êtes", "suis"], correctAnswer: "sommes" },
          { id: 'q2-fr-verb', type: 'fill-in-the-blank', prompt: "Complete the sentence: 'J' ___ une pomme.' (I have an apple.)", sentenceParts: ["J'", " une pomme."], correctAnswer: "ai" },
          { id: 'q3-fr-verb', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'You are tall.', wordBank: ["es", "Tu", "grand", "."], correctAnswer: "Tu es grand." },
          { id: 'q4-fr-verb', type: 'multiple-choice', prompt: 'Which verb means "to go"?', options: ["Avoir", "Aller", "Faire", "Être"], correctAnswer: "Aller" },
          { id: 'q5-fr-verb', type: 'speech', prompt: 'Speak the following sentence:', sentence: 'Nous allons au cinéma' },
      ]
  },
  {
      topicId: 'topic-2-1-fr',
      questions: [
          { id: 'q1-fr-fam', type: 'multiple-choice', prompt: 'How do you say "mother" in French?', options: ['Père', 'Mère', 'Frère', 'Sœur'], correctAnswer: 'Mère' },
          { id: 'q2-fr-fam', type: 'word-bank', prompt: 'Translate:', sentenceToTranslate: 'He is my brother.', wordBank: ['mon', 'frère', 'est', 'C\''], correctAnswer: 'C\'est mon frère' },
      ]
  },
  {
    topicId: 'topic-3-1-fr',
    questions: [
        { id: 'q1-fr-food', type: 'multiple-choice', prompt: 'How do you ask for the bill?', options: ["L'addition, s'il vous plaît.", "Je voudrais un café.", "Où sont les toilettes?", "C'est délicieux."], correctAnswer: "L'addition, s'il vous plaît." },
        { id: 'q2-fr-food', type: 'speech', prompt: 'Say: "I would like a croissant."', sentence: "Je voudrais un croissant" },
    ]
  },
];
const questionsByTopicAr: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-ar',
    questions: [
      { id: 'q1-ar', type: 'multiple-choice', prompt: 'كيف تقول "Hello" بالعربية؟', options: ['مرحباً', 'شكراً', 'وداعاً', 'نعم'], correctAnswer: 'مرحباً' },
      { id: 'q2-ar', type: 'speech', prompt: 'تكلم الجملة التالية:', sentence: 'كيف حالك؟' },
      { id: 'q3-ar', type: 'word-bank', prompt: 'ترجم هذه الجملة:', sentenceToTranslate: 'My name is Ahmed.', wordBank: ["اسمي", "أحمد", "."], correctAnswer: "اسمي أحمد." },
      { id: 'q4-ar', type: 'listening', prompt: 'ماذا تسمع؟', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/shukran--_ar_1.mp3', options: ['من فضلك', 'شكراً', 'عفواً', 'إلى اللقاء'], correctAnswer: 'شكراً' },
      { id: 'q5-ar', type: 'multiple-choice', prompt: 'كيف تقول "Goodbye" بالعربية؟', options: ['أهلاً', 'مرحباً', 'مع السلامة', 'صباح الخير'], correctAnswer: 'مع السلامة' },
      { id: 'q6-ar', type: 'fill-in-the-blank', prompt: "أكمل العبارة لـ 'You're welcome':", sentenceParts: ["", " وسهلا"], correctAnswer: "أهلا"},
      { id: 'q7-ar', type: 'multiple-choice', prompt: 'What does "ما اسمك؟" mean?', options: ['How are you?', 'Where are you from?', 'What is your name?', 'How old are you?'], correctAnswer: 'What is your name?' },
      { id: 'q8-ar', type: 'speech', prompt: 'تكلم الجملة التالية:', sentence: 'تشرفنا' },
    ]
  },
  {
      topicId: 'topic-1-2-ar', // الأبجدية
      questions: [
        { id: 'q1-ar-alpha', type: 'multiple-choice', prompt: 'How many letters are in the Arabic alphabet?', options: ['22', '28', '30', '25'], correctAnswer: '28' },
        { id: 'q2-ar-alpha', type: 'speech', prompt: 'Pronounce the first letter of the alphabet:', sentence: 'ألف' },
        { id: 'q3-ar-alpha', type: 'multiple-choice', prompt: 'Which letter looks like a boat with one dot below it?', options: ['ت', 'ب', 'ن', 'ث'], correctAnswer: 'ب' },
        { id: 'q4-ar-alpha', type: 'listening', prompt: 'Which word starts with the letter "ج" (jeem)?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/jamal--_ar_1.mp3', options: ['جمل', 'بيت', 'تفاح', 'شمس'], correctAnswer: 'جمل' },
        { id: 'q5-ar-alpha', type: 'multiple-choice', prompt: 'Arabic script is written and read from:', options: ['Left to right', 'Top to bottom', 'Right to left', 'Bottom to top'], correctAnswer: 'Right to left' },
    ]
  },
  {
      topicId: 'topic-1-3-ar', // عبارات شائعة
      questions: [
        { id: 'q1-ar-phrase', type: 'word-bank', prompt: 'ترجم هذه الجملة:', sentenceToTranslate: "I don't speak Arabic.", wordBank: ["أتكلم", "لا", "العربية", "."], correctAnswer: "لا أتكلم العربية." },
        { id: 'q2-ar-phrase', type: 'multiple-choice', prompt: 'How do you ask "Where is the bathroom?"', options: ["بكم هذا؟", "كم الساعة؟", "أين الحمام؟", "هل تتكلم الإنجليزية؟"], correctAnswer: "أين الحمام؟" },
        { id: 'q3-ar-phrase', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'أريد قهوة' },
        { id: 'q4-ar-phrase', type: 'fill-in-the-blank', prompt: "أكمل العبارة لـ 'I am hungry':", sentenceParts: ["أنا ", ""], correctAnswer: "جائع"},
        { id: 'q5-ar-phrase', type: 'listening', prompt: 'What question is being asked?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/bikam_hadha--_ar_1.mp3', options: ["What's your name?", "How much is this?", "What time is it?", "Where is the bathroom?"], correctAnswer: "How much is this?" },
      ]
  },
  {
      topicId: 'topic-1-4-ar', // أفعال أساسية
      questions: [
          { id: 'q1-ar-verb', type: 'multiple-choice', prompt: 'What is the "I" form of the verb "to drink" (شرب) in the present tense?', options: ["يشرب", "تشرب", "أشرب", "نشرب"], correctAnswer: "أشرب" },
          { id: 'q2-ar-verb', type: 'fill-in-the-blank', prompt: "Complete the sentence: 'هو ___ إلى المدرسة.' (He goes to school.)", sentenceParts: ["هو ", " إلى المدرسة."], correctAnswer: "يذهب" },
          { id: 'q3-ar-verb', type: 'word-bank', prompt: 'ترجم هذه الجملة:', sentenceToTranslate: 'She wants water.', wordBank: ["ماءً", "هي", "تريد", "."], correctAnswer: "هي تريد ماءً." },
          { id: 'q4-ar-verb', type: 'multiple-choice', prompt: 'Which verb means "to eat"?', options: ["شرب", "أكل", "نام", "كتب"], correctAnswer: "أكل" },
          { id: 'q5-ar-verb', type: 'speech', prompt: 'Speak the following sentence:', sentence: 'نحن نأكل التفاح' },
      ]
  },
    {
      topicId: 'topic-2-1-ar',
      questions: [
          { id: 'q1-ar-fam', type: 'multiple-choice', prompt: 'كيف تقول "father" بالعربية؟', options: ['أم', 'أخ', 'أخت', 'أب'], correctAnswer: 'أب' },
          { id: 'q2-ar-fam', type: 'word-bank', prompt: 'Translate:', sentenceToTranslate: 'This is my sister.', wordBank: ['أختي', 'هذه'], correctAnswer: 'هذه أختي' },
      ]
  },
  {
    topicId: 'topic-3-1-ar',
    questions: [
        { id: 'q1-ar-food', type: 'multiple-choice', prompt: 'How do you ask for the bill?', options: ["أريد قهوة", "الحساب، من فضلك", "لذيذ جداً", "أين الحمام؟"], correctAnswer: "الحساب، من فضلك" },
        { id: 'q2-ar-food', type: 'speech', prompt: 'Say: "I want falafel."', sentence: "أريد فلافل" },
    ]
  },
];
const questionsByTopicEn: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-en',
    questions: [
      { id: 'q1-en', type: 'multiple-choice', prompt: 'How do you say "Hola" in English?', options: ['Hello', 'Goodbye', 'Thank you', 'Please'], correctAnswer: 'Hello' },
      { id: 'q2-en', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'How are you?' },
      { id: 'q3-en', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'My name is John.', wordBank: ["name", "is", "My", "John", "."], correctAnswer: "My name is John." },
      { id: 'q4-en', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/good_morning--_en_us_1.mp3', options: ['Good evening', 'Good afternoon', 'Good morning', 'Good night'], correctAnswer: 'Good morning' },
      { id: 'q5-en', type: 'multiple-choice', prompt: 'How do you say "Merci" in English?', options: ['You\'re welcome', 'I\'m sorry', 'Thank you', 'Excuse me'], correctAnswer: 'Thank you' },
      { id: 'q6-en', type: 'fill-in-the-blank', prompt: "Complete the phrase for 'Nice to meet you':", sentenceParts: ["Nice to ", " you"], correctAnswer: "meet"},
      { id: 'q7-en', type: 'multiple-choice', prompt: 'What does "Goodbye" mean?', options: ['Hello', 'See you later', 'Farewell', 'Welcome'], correctAnswer: 'Farewell' },
      { id: 'q8-en', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'You are welcome' },
    ]
  },
  {
    topicId: 'topic-1-2-en', // The Alphabet
    questions: [
      { id: 'q1-en-alpha', type: 'multiple-choice', prompt: 'How many vowels are in the English alphabet?', options: ['3', '5', '7', '6'], correctAnswer: '5' },
      { id: 'q2-en-alpha', 'type': 'speech', prompt: 'Pronounce the word "Apple":', sentence: 'Apple' },
      { id: 'q3-en-alpha', 'type': 'listening', prompt: 'Which word starts with the letter "C"?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/cat--_en_us_1.mp3', options: ['Dog', 'Fish', 'Cat', 'Bird'], correctAnswer: 'Cat' },
      { id: 'q4-en-alpha', type: 'multiple-choice', prompt: 'The letters "C" and "H" together often make what sound?', options: ['sh', 'th', 'ch', 'ph'], correctAnswer: 'ch' },
      { id: 'q5-en-alpha', type: 'fill-in-the-blank', prompt: "Complete the sequence: A, B, C, D, ", sentenceParts: ["", ""], correctAnswer: "E"},
    ]
  },
  {
    topicId: 'topic-1-3-en', // Common Phrases
    questions: [
        { id: 'q1-en-phrase', type: 'word-bank', prompt: 'Build the sentence:', sentenceToTranslate: "I am from Canada.", wordBank: ["from", "I", "Canada", "am", "."], correctAnswer: "I am from Canada." },
        { id: 'q2-en-phrase', type: 'multiple-choice', prompt: 'How do you ask for help?', options: ["I need help.", "I am lost.", "I am hungry.", "I am thirsty."], correctAnswer: "I need help." },
        { id: 'q3-en-phrase', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Where is the library?' },
        { id: 'q4-en-phrase', type: 'fill-in-the-blank', prompt: "Complete the question: '______ old are you?'", sentenceParts: ["", " old are you?"], correctAnswer: "How"},
        { id: 'q5-en-phrase', type: 'listening', prompt: 'What is being said?', audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/20200429/excuse_me--_en_us_1.mp3', options: ["You're welcome", "I'm sorry", "Excuse me", "Thank you"], correctAnswer: "Excuse me" },
    ]
  },
  {
      topicId: 'topic-1-4-en', // Basic Verbs
      questions: [
          { id: 'q1-en-verb', type: 'multiple-choice', prompt: 'What is the past tense of "go"?', options: ["gone", "goed", "went", "going"], correctAnswer: "went" },
          { id: 'q2-en-verb', type: 'fill-in-the-blank', prompt: "Complete the sentence: 'They ___ happy.'", sentenceParts: ["They ", " happy."], correctAnswer: "are" },
          { id: 'q3-en-verb', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'We eat rice.', wordBank: ["rice", "We", "eat", "."], correctAnswer: "We eat rice." },
          { id: 'q4-en-verb', type: 'multiple-choice', prompt: 'Which verb means "to see"?', options: ["Look", "Watch", "See", "Hear"], correctAnswer: "See" },
          { id: 'q5-en-verb', type: 'speech', prompt: 'Speak the following sentence:', sentence: 'She reads a book' },
      ]
  },
  {
      topicId: 'topic-2-1-en',
      questions: [
          { id: 'q1-en-fam', type: 'multiple-choice', prompt: 'How do you say "hermano" in English?', options: ['Sister', 'Father', 'Brother', 'Mother'], correctAnswer: 'Brother' },
          { id: 'q2-en-fam', type: 'word-bank', prompt: 'Translate:', sentenceToTranslate: 'She is my mother.', wordBank: ['my', 'is', 'She', 'mother'], correctAnswer: 'She is my mother' },
      ]
  },
  {
    topicId: 'topic-3-1-en',
    questions: [
        { id: 'q1-en-food', type: 'multiple-choice', prompt: 'How do you ask for the bill?', options: ["I would like a coffee.", "The bill, please.", "This is delicious.", "Where is the restroom?"], correctAnswer: "The bill, please." },
        { id: 'q2-en-food', type: 'speech', prompt: 'Say: "I would like a pizza."', sentence: "I would like a pizza" },
    ]
  },
];
const questionsByTopicSw: TopicQuestions[] = [
  {
    topicId: 'topic-1-1-sw',
    questions: [
      { id: 'q1-sw', type: 'multiple-choice', prompt: 'Unasemaje "Hello" kwa Kiswahili?', options: ['Jambo', 'Kwaheri', 'Asante', 'Tafadhali'], correctAnswer: 'Jambo' },
      { id: 'q2-sw', type: 'speech', prompt: 'Sema kifungu kifuatacho:', sentence: 'Habari yako?' },
      { id: 'q3-sw', type: 'word-bank', prompt: 'Tafsiri sentensi hii:', sentenceToTranslate: 'My name is Juma.', wordBank: ["Jina", "langu", "ni", "Juma", "."], correctAnswer: "Jina langu ni Juma." },
      { id: 'q4-sw', type: 'listening', prompt: 'Unasikia nini?', audioUrl: 'https://firebasestorage.googleapis.com/v0/b/lingolink-84273.appspot.com/o/swahili_audio%2Fasante.mp3?alt=media', options: ['Samahani', 'Tafadhali', 'Karibu', 'Asante'], correctAnswer: 'Asante' },
      { id: 'q5-sw', type: 'multiple-choice', prompt: 'Unasemaje "Goodbye" kwa Kiswahili?', options: ['Shikamoo', 'Habari', 'Karibu', 'Kwaheri'], correctAnswer: 'Kwaheri' },
      { id: 'q6-sw', type: 'fill-in-the-blank', prompt: "Kamilisha kifungu cha 'You're welcome':", sentenceParts: ["", " sana"], correctAnswer: "Karibu"},
      { id: 'q7-sw', type: 'multiple-choice', prompt: 'What does "Jina lako nani?" mean?', options: ['How are you?', 'Where are you from?', 'What is your name?', 'How old are you?'], correctAnswer: 'What is your name?' },
      { id: 'q8-sw', type: 'speech', prompt: 'Sema kifungu kifuatacho:', sentence: 'Tafadhali' },
    ]
  },
  {
    topicId: 'topic-1-2-sw', // Alfabeti
    questions: [
      { id: 'q1-sw-alpha', type: 'multiple-choice', prompt: 'The Swahili alphabet is based on which script?', options: ['Cyrillic', 'Arabic', 'Latin', 'Greek'], correctAnswer: 'Latin' },
      { id: 'q2-sw-alpha', 'type': 'speech', prompt: 'Pronounce the Swahili word for "book":', sentence: 'kitabu' },
      { id: 'q3-sw-alpha', 'type': 'listening', prompt: 'Ni neno lipi lina sauti ya "ch"?', audioUrl: 'https://firebasestorage.googleapis.com/v0/b/lingolink-84273.appspot.com/o/swahili_audio%2Fchakula.mp3?alt=media', options: ['Chakula', 'Sasa', 'Baba', 'Kiti'], correctAnswer: 'Chakula' },
      { id: 'q4-sw-alpha', type: 'multiple-choice', prompt: 'In Swahili, vowels are generally pronounced:', options: ['Short and sharp, like in Italian', 'Long and drawn out', 'Silently at the end of words', 'They vary randomly'], correctAnswer: 'Short and sharp, like in Italian' },
      { id: 'q5-sw-alpha', type: 'multiple-choice', prompt: 'Which two letters combined make a "ny" sound, as in "canyon"?', options: ['ng', 'ny', 'sh', 'dh'], correctAnswer: 'ny' },
    ]
  },
  {
    topicId: 'topic-1-3-sw', // Misemo ya Kawaida
    questions: [
        { id: 'q1-sw-phrase', type: 'word-bank', prompt: 'Tafsiri sentensi hii:', sentenceToTranslate: "I don't understand.", wordBank: ["sielewi", "Mimi", "."], correctAnswer: "Mimi sielewi." },
        { id: 'q2-sw-phrase', type: 'multiple-choice', prompt: 'Unasemaje "How much is it?"', options: ["Ni bei gani?", "Saa ngapi?", "Choo kiko wapi?", "Unasema Kiingereza?"], correctAnswer: "Ni bei gani?" },
        { id: 'q3-sw-phrase', type: 'speech', prompt: 'Sema kifungu kifuatacho:', sentence: 'Naomba maji' },
        { id: 'q4-sw-phrase', type: 'fill-in-the-blank', prompt: "Kamilisha kifungu cha 'I am tired':", sentenceParts: ["Nime", ""], correctAnswer: "choka"},
        { id: 'q5-sw-phrase', type: 'listening', prompt: 'Ni swali gani linaulizwa?', audioUrl: 'https://firebasestorage.googleapis.com/v0/b/lingolink-84273.appspot.com/o/swahili_audio%2Fchoo_kiko_wapi.mp3?alt=media', options: ["What's your name?", "How much is it?", "What time is it?", "Where is the bathroom?"], correctAnswer: "Where is the bathroom?" },
    ]
  },
  {
      topicId: 'topic-1-4-sw', // Vitenzi vya Msingi
      questions: [
          { id: 'q1-sw-verb', type: 'multiple-choice', prompt: 'What is the "I" form of the verb "kupenda" (to like/love)?', options: ["unapenda", "anapenda", "ninapenda", "tunapenda"], correctAnswer: "ninapenda" },
          { id: 'q2-sw-verb', type: 'fill-in-the-blank', prompt: "Kamilisha sentensi: 'Wao ___ shuleni.' (They are at school.)", sentenceParts: ["Wao ", " shuleni."], correctAnswer: "wako" },
          { id: 'q3-sw-verb', type: 'word-bank', prompt: 'Tafsiri sentensi hii:', sentenceToTranslate: 'You read a book.', wordBank: ["kitabu", "unasoma", "Wewe", "."], correctAnswer: "Wewe unasoma kitabu." },
          { id: 'q4-sw-verb', type: 'multiple-choice', prompt: 'Which verb means "to eat"?', options: ["Kunywa", "Kula", "Kulala", "Kuandika"], correctAnswer: "Kula" },
          { id: 'q5-sw-verb', type: 'speech', prompt: 'Sema sentensi ifuatayo:', sentence: 'Sisi tunakula ugali' },
      ]
  },
    {
      topicId: 'topic-2-1-sw',
      questions: [
          { id: 'q1-sw-fam', type: 'multiple-choice', prompt: 'How do you say "mother" in Swahili?', options: ['Baba', 'Kaka', 'Dada', 'Mama'], correctAnswer: 'Mama' },
          { id: 'q2-sw-fam', type: 'word-bank', prompt: 'Translate:', sentenceToTranslate: 'He is my father.', wordBank: ['wangu', 'baba', 'ni', 'Huyu'], correctAnswer: 'Huyu ni baba wangu' },
      ]
  },
  {
    topicId: 'topic-3-1-sw',
    questions: [
        { id: 'q1-sw-food', type: 'multiple-choice', prompt: 'How do you ask for the bill?', options: ["Naomba kahawa.", "Chakula kitamu.", "Choo kiko wapi?", "Naomba bili."], correctAnswer: "Naomba bili." },
        { id: 'q2-sw-food', type: 'speech', prompt: 'Say: "I would like some rice."', sentence: "Naomba wali kidogo" },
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
