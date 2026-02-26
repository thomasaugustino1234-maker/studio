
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

export const questionsByTopic: TopicQuestions[] = [
  // Unit 1
  {
    topicId: 'topic-1-1', // Greetings
    questions: [
      { id: 'q1', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=hola', options: ['Hello', 'Goodbye', 'Thank you', 'Please'], correctAnswer: 'Hello' },
      { id: 'q2', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'Thank you very much.', wordBank: ["gracias", "De", "nada", "Muchas", "Por", "favor", "."], correctAnswer: "Muchas gracias."},
      { id: 'q3', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Buenos días' },
      { id: 'q4', type: 'multiple-choice', prompt: 'How do you ask "How are you?" (informal)?', options: ['¿Qué pasa?', '¿Cómo estás?', '¿Qué tal?', '¿Cómo está usted?'], correctAnswer: '¿Cómo estás?' },
      { id: 'q5', type: 'fill-in-the-blank', prompt: "Complete the phrase for 'Nice to meet you':", sentenceParts: ["Mucho ", ""], correctAnswer: "gusto"},
      { id: 'q6', type: 'multiple-choice', prompt: 'How do you say "Goodbye" in Spanish?', options: ['Hola', 'Adiós', 'Hasta luego', 'Nos vemos'], correctAnswer: 'Adiós' },
      { id: 'q7', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=de%20nada', options: ['You\'re welcome', 'I\'m sorry', 'Excuse me', 'Good night'], correctAnswer: 'You\'re welcome' },
      { id: 'q8', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Por favor' },
      { id: 'q9', type: 'multiple-choice', prompt: 'How do you say "I am sorry"?', options: ['Con permiso', 'Salud', 'Lo siento', 'De nada'], correctAnswer: 'Lo siento' },
      { id: 'q10', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'See you later.', wordBank: ['Adiós', 'Hasta', 'días', 'luego', 'Buenas', 'tardes', '.'], correctAnswer: 'Hasta luego.' },
    ]
  },
  {
    topicId: 'topic-1-2', // The Alphabet
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: "Which letter is silent in Spanish?", options: ['J', 'H', 'Y', 'W'], correctAnswer: 'H' },
      { id: 'q2', type: 'listening', prompt: "Which word has the 'y' sound of 'll'?", audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=calle', options: ["Calle", "Casa", "Cero", "Como"], correctAnswer: 'Calle' },
      { id: 'q3', type: 'multiple-choice', prompt: "The letter 'ñ' in 'español' sounds like which English combination?", options: ['n', 'gn', 'ny', 'nh'], correctAnswer: 'ny' },
      { id: 'q4', type: 'speech', prompt: "Pronounce the word for 'ham':", sentence: 'jamón' },
      { id: 'q5', type: 'multiple-choice', prompt: "In Spanish, how is the letter 'v' often pronounced?", options: ['Exactly like English "v"', 'Similar to the letter "b"', 'Like the letter "f"', 'Like the letter "w"'], correctAnswer: 'Similar to the letter "b"' },
      { id: 'q6', type: 'fill-in-the-blank', prompt: "The name of the letter 'z' in Spanish is:", sentenceParts: ["", "eta"], correctAnswer: 'z' },
      { id: 'q7', type: 'multiple-choice', prompt: "Which letter is sometimes called 'i griega'?", options: ['i', 'j', 'y', 'll'], correctAnswer: 'y' },
      { id: 'q8', type: 'listening', prompt: "Which word uses the 's' sound for 'c'?", audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=cielo', options: ["Cielo", "Carro", "Cubo", "Clase"], correctAnswer: "Cielo" },
      { id: 'q9', type: 'multiple-choice', prompt: "What is the name of the letter 'h' in Spanish?", options: ['eche', 'ache', 'hache', 'hota'], correctAnswer: 'hache' },
      { id: 'q10', type: 'multiple-choice', prompt: "Which of these is NOT a letter in the modern Spanish alphabet?", options: ['ñ', 'w', 'ch', 'rr'], correctAnswer: 'ch' },
    ]
  },
  {
    topicId: 'topic-1-3', // Common Phrases
    questions: [
      { id: 'q1', type: 'speech', prompt: 'Ask "What is your name?":', sentence: '¿Cómo te llamas?' },
      { id: 'q2', type: 'listening', prompt: 'What does this phrase mean?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=no%20entiendo', options: ['I don\'t know', 'I don\'t want', 'I don\'t understand', 'I can\'t'], correctAnswer: 'I don\'t understand' },
      { id: 'q3', type: 'fill-in-the-blank', prompt: 'Ask "Where is the bathroom?":', sentenceParts: ["¿Dónde está el ", "?"], correctAnswer: "baño" },
      { id: 'q4', type: 'multiple-choice', prompt: 'What does "Tengo hambre" mean?', options: ['I am tired', 'I am thirsty', 'I am hungry', 'I am cold'], correctAnswer: 'I am hungry' },
      { id: 'q5', type: 'word-bank', prompt: 'Translate this question:', sentenceToTranslate: 'How much does it cost?', wordBank: ['¿', 'Cuánto', 'es', 'Por', 'qué', 'cuesta', '?'], correctAnswer: '¿Cuánto cuesta?' },
      { id: 'q6', type: 'speech', prompt: 'Say "I need help":', sentence: 'Necesito ayuda' },
      { id: 'q7', type: 'listening', prompt: 'What is this phrase?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=te%20quiero', options: ['I hate you', 'I need you', 'I see you', 'I love you'], correctAnswer: 'I love you' },
      { id: 'q8', type: 'multiple-choice', prompt: 'How do you say "Can you speak slower?"', options: ['¿Puede repetir?', '¿Habla inglés?', '¿Puede hablar más despacio?', 'No entiendo'], correctAnswer: '¿Puede hablar más despacio?' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What does "¡Salud!" mean when someone sneezes?', options: ['Health!', 'Cheers!', 'Bless you!', 'Be quiet!'], correctAnswer: 'Bless you!' },
      { id: 'q10', type: 'word-bank', prompt: 'Translate "Have a good trip!"', sentenceToTranslate: 'Have a good trip!', wordBank: ['¡', 'Buen', 'provecho', 'viaje', 'suerte', '!', 'Feliz'], correctAnswer: '¡Buen viaje!' },
    ]
  },
  {
    topicId: 'topic-1-4', // Basic Verbs
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Which two verbs mean "to be" in Spanish?', options: ['Ser & Estar', 'Tener & Haber', 'Ir & Venir', 'Hacer & Poner'], correctAnswer: 'Ser & Estar' },
      { id: 'q2', type: 'listening', prompt: 'What does this verb mean?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=tener', options: ['to want', 'to have', 'to be', 'to go'], correctAnswer: 'to have' },
      { id: 'q3', type: 'fill-in-the-blank', prompt: 'The verb "to go" is:', sentenceParts: ["", ""], correctAnswer: "Ir" },
      { id: 'q4', type: 'word-bank', prompt: 'Translate "I eat bread"', sentenceToTranslate: 'I eat bread', wordBank: ['Yo', 'bebo', 'como', 'pan', 'agua', '.'], correctAnswer: 'Yo como pan.' },
      { id: 'q5', type: 'multiple-choice', prompt: 'The verb "querer" means...', options: ['to be able to', 'to know', 'to put', 'to want'], correctAnswer: 'to want' },
      { id: 'q6', type: 'speech', prompt: 'Say "I do my homework":', sentence: 'Hago mis deberes' },
      { id: 'q7', type: 'word-bank', prompt: 'Translate "She speaks"', wordBank: ['Ella', 'habla', 'El', 'hablo', 'come', 'viven'], correctAnswer: 'Ella habla' },
      { id: 'q8', type: 'listening', prompt: 'What does this verb mean?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=poder', options: ['to see', 'to say', 'to be able to', 'to bring'], correctAnswer: 'to be able to' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What is the "tú" form of the verb "vivir" (to live)?', options: ['Vivo', 'Vives', 'Vive', 'Vivimos'], correctAnswer: 'Vives' },
      { id: 'q10', type: 'speech', prompt: 'Say "We drink water":', sentence: 'Bebemos agua' },
    ]
  },

  // Unit 2
  {
    topicId: 'topic-2-1', // Family
    questions: [
      { id: 'q1', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=madre', options: ['Father', 'Sister', 'Mother', 'Son'], correctAnswer: 'Mother' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "brother"?', options: ['Hermano', 'Hermana', 'Primo', 'Tío'], correctAnswer: 'Hermano' },
      { id: 'q3', type: 'word-bank', prompt: 'Translate: "my family"', sentenceToTranslate: 'My family', wordBank: ['Mi', 'familia', 'Tu', 'amigo', 'La', 'su'], correctAnswer: 'Mi familia' },
      { id: 'q4', type: 'multiple-choice', prompt: 'What does "hija" mean?', options: ['Son', 'Niece', 'Daughter', 'Aunt'], correctAnswer: 'Daughter' },
      { id: 'q5', type: 'fill-in-the-blank', prompt: 'Your mother\'s sister is your ___', sentenceParts: ["", ""], correctAnswer: 'tía' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What is an "esposo"?', options: ['Husband', 'Wife', 'Father', 'Son'], correctAnswer: 'Husband' },
      { id: 'q7', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=primo', options: ['Uncle', 'Cousin (male)', 'Nephew', 'Brother'], correctAnswer: 'Cousin (male)' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is a "sobrino"?', options: ['Nephew', 'Uncle', 'Grandson', 'Brother-in-law'], correctAnswer: 'Nephew' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The term "padres" can mean "parents" or...', options: ['Mothers', 'Fathers', 'Siblings', 'Relatives'], correctAnswer: 'Fathers' },
      { id: 'q10', type: 'speech', prompt: 'Say "I love my family"', sentence: 'Quiero a mi familia' },
    ]
  },
  {
    topicId: 'topic-2-2', // Descriptions
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you say "tall" for a male?', options: ['Alta', 'Alto', 'Bajo', 'Baja'], correctAnswer: 'Alto' },
      { id: 'q2', type: 'multiple-choice', prompt: 'The opposite of "joven" (young) is...', options: ['Viejo', 'Nuevo', 'Bueno', 'Grande'], correctAnswer: 'Viejo' },
      { id: 'q3', type: 'listening', prompt: 'What color hair is being described?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=rubio', options: ['Brown hair', 'Black hair', 'Red hair', 'Blond hair'], correctAnswer: 'Blond hair' },
      { id: 'q4', type: 'word-bank', prompt: 'Translate: "He has green eyes"', sentenceToTranslate: 'He has green eyes', wordBank: ['Él', 'tiene', 'ojos', 'verdes', 'azules', 'Ella', 'pelo'], correctAnswer: 'Él tiene ojos verdes' },
      { id: 'q5', type: 'speech', prompt: 'Say "She is short and funny"', sentence: 'Ella es baja y divertida' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The word "delgado" means...', options: ['Strong', 'Fat', 'Thin', 'Short'], correctAnswer: 'Thin' },
      { id: 'q7', type: 'fill-in-the-blank', prompt: 'What is the feminine form of "trabajador" (hard-working)?', sentenceParts: ["trabajador", ""], correctAnswer: 'a' },
      { id: 'q8', type: 'word-bank', prompt: 'Translate "She is very intelligent"', sentenceToTranslate: 'She is very intelligent', wordBank: ['Ella', 'es', 'muy', 'inteligente', 'tonta', '.'], correctAnswer: 'Ella es muy inteligente.' },
      { id: 'q9', type: 'listening', prompt: 'What personality trait do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=serio', options: ['Funny', 'Serious', 'Happy', 'Sad'], correctAnswer: 'Serious' },
      { id: 'q10', type: 'multiple-choice', prompt: 'Which word means "short" (in height)?', options: ['Largo', 'Corto', 'Bajo', 'Pequeño'], correctAnswer: 'Bajo' },
    ]
  },
  {
    topicId: 'topic-2-3', // Professions
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Who works in a hospital?', options: ['El panadero', 'El médico', 'El bombero', 'El cartero'], correctAnswer: 'El médico' },
      { id: 'q2', type: 'listening', prompt: 'What profession do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=profesor', options: ['Professor/Teacher', 'Lawyer', 'Cook', 'Engineer'], correctAnswer: 'Professor/Teacher' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is the Spanish word for "lawyer"?', options: ['Juez', 'Policía', 'Abogado', 'Periodista'], correctAnswer: 'Abogado' },
      { id: 'q4', type: 'word-bank', prompt: 'Translate "A firefighter fights fires"', sentenceToTranslate: 'A firefighter fights fires', wordBank: ['Un', 'bombero', 'apaga', 'incendios', 'lucha', 'fuego'], correctAnswer: 'Un bombero apaga incendios' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does a "cocinero" do?', options: ['Canta (sings)', 'Pinta (paints)', 'Escribe (writes)', 'Cocina (cooks)'], correctAnswer: 'Cocina (cooks)' },
      { id: 'q6', type: 'fill-in-the-blank', prompt: 'How do you say "the engineer" (female)?', sentenceParts: ["La ", ""], correctAnswer: 'ingeniera' },
      { id: 'q7', type: 'multiple-choice', prompt: 'A "periodista" works with...', options: ['Noticias (news)', 'Animales (animals)', 'Coches (cars)', 'Ropa (clothes)'], correctAnswer: 'Noticias (news)' },
      { id: 'q8', type: 'speech', prompt: 'Say "My father is an architect"', sentence: 'Mi padre es arquitecto' },
      { id: 'q9', type: 'listening', prompt: 'Who delivers letters?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=cartero', options: ['The mail carrier', 'The gardener', 'The mechanic', 'The hairdresser'], correctAnswer: 'The mail carrier' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a "científico"?', options: ['Dancer', 'Scientist', 'Secretary', 'Singer'], correctAnswer: 'Scientist' },
    ]
  },
  // Unit 3
  {
    topicId: 'topic-3-1', // Restaurant
    questions: [
      { id: 'q1', type: 'word-bank', prompt: 'Translate:', sentenceToTranslate: 'The menu, please.', wordBank: ['El', 'menú', ',', 'por', 'favor', '.', 'La', 'cuenta'], correctAnswer: 'El menú, por favor.' },
      { id: 'q2', type: 'listening', prompt: 'What drink is being ordered?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=agua', options: ['A wine', 'A soda', 'A beer', 'A water'], correctAnswer: 'A water' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is "la cuenta"?', options: ['The food', 'The drink', 'The bill', 'The table'], correctAnswer: 'The bill' },
      { id: 'q4', type: 'multiple-choice', prompt: '"El plato principal" is the...', options: ['Appetizer', 'Dessert', 'Main course', 'Drink'], correctAnswer: 'Main course' },
      { id: 'q5', type: 'speech', prompt: 'Say "I would like the chicken"', sentence: 'Me gustaría el pollo' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What is "el postre"?', options: ['The starter', 'The dessert', 'The soup', 'The salad'], correctAnswer: 'The dessert' },
      { id: 'q7', type: 'fill-in-the-blank', prompt: 'A "camarero" is a...', sentenceParts: ["", ""], correctAnswer: 'waiter' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What does "¡Buen provecho!" mean?', options: ['Enjoy your meal!', 'Thank you!', 'Hello!', 'Goodbye!'], correctAnswer: 'Enjoy your meal!' },
      { id: 'q9', type: 'listening', prompt: 'What is being requested?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=reserva', options: ['A drink', 'A tip', 'A fork', 'A reservation'], correctAnswer: 'A reservation' },
      { id: 'q10', type: 'word-bank', prompt: 'Translate "fork, knife, spoon"', sentenceToTranslate: 'fork, knife, spoon', wordBank: ['tenedor', 'cuchillo', 'cuchara', 'plato', 'vaso', 'servilleta'], correctAnswer: 'tenedor, cuchillo, cuchara' },
    ]
  },
  {
    topicId: 'topic-3-2', // Fruits & Veg
    questions: [
      { id: 'q1', type: 'listening', prompt: 'What fruit do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=manzana', options: ['Pear', 'Apple', 'Banana', 'Orange'], correctAnswer: 'Apple' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "grapes" in Spanish?', options: ['Fresas', 'Uvas', 'Cerezas', 'Limones'], correctAnswer: 'Uvas' },
      { id: 'q3', type: 'multiple-choice', prompt: 'Which of these is a citrus fruit?', options: ['Plátano', 'Naranja', 'Pera', 'Sandía'], correctAnswer: 'Naranja' },
      { id: 'q4', 'type': 'speech', prompt: 'Say "I like lettuce"', sentence: 'Me gusta la lechuga' },
      { id: 'q5', type: 'word-bank', prompt: 'Translate "I need potatoes and onions"', sentenceToTranslate: 'I need potatoes and onions', wordBank: ['Necesito', 'patatas', 'y', 'cebollas', 'tomates', 'zanahorias'], correctAnswer: 'Necesito patatas y cebollas' },
      { id: 'q6', type: 'fill-in-the-blank', prompt: 'A "zanahoria" is what color?', sentenceParts: ["", ""], correctAnswer: 'naranja' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is a "fresa"?', options: ['Blueberry', 'Raspberry', 'Strawberry', 'Cherry'], correctAnswer: 'Strawberry' },
      { id: 'q8', type: 'listening', prompt: 'Which vegetable do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=tomate', options: ['Cucumber', 'Pepper', 'Tomato', 'Onion'], correctAnswer: 'Tomato' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The word "ajo" means...', options: ['Garlic', 'Mushroom', 'Corn', 'Pea'], correctAnswer: 'Garlic' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a "plátano"?', options: ['Pineapple', 'Watermelon', 'Banana', 'Peach'], correctAnswer: 'Banana' },
    ]
  },
  {
    topicId: 'topic-3-3', // Drinks
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is "leche"?', options: ['Juice', 'Water', 'Milk', 'Soda'], correctAnswer: 'Milk' },
      { id: 'q2', type: 'listening', prompt: 'What drink is this?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=zumo%20de%20naranja', options: ['Apple juice', 'Orange juice', 'Pineapple juice', 'Grape juice'], correctAnswer: 'Orange juice' },
      { id: 'q3', type: 'word-bank', prompt: 'Translate "a glass of red wine"', sentenceToTranslate: 'a glass of red wine', wordBank: ['una', 'copa', 'de', 'vino', 'tinto', 'blanco'], correctAnswer: 'una copa de vino tinto' },
      { id: 'q4', type: 'multiple-choice', prompt: 'A "cerveza" is a...', options: ['Coffee', 'Tea', 'Beer', 'Soft drink'], correctAnswer: 'Beer' },
      { id: 'q5', type: 'speech', prompt: 'Order "a coffee with milk"', sentence: 'Un café con leche, por favor' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What does "agua sin gas" mean?', options: ['Sparkling water', 'Still water', 'Hot water', 'Cold water'], correctAnswer: 'Still water' },
      { id: 'q7', type: 'fill-in-the-blank', prompt: 'A "refresco" is a...', sentenceParts: ["", " drink"], correctAnswer: 'soft' },
      { id: 'q8', type: 'multiple-choice', prompt: 'How do you say "a cup of tea"?', options: ['Una taza de café', 'Un vaso de leche', 'Una taza de té', 'Una copa de vino'], correctAnswer: 'Una taza de té' },
      { id: 'q9', type: 'listening', prompt: 'What is this drink?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=batido', options: ['Milkshake/smoothie', 'Hot chocolate', 'Lemonade', 'Ice tea'], correctAnswer: 'Milkshake/smoothie' },
      { id: 'q10', type: 'multiple-choice', prompt: 'To make a toast, you can say "¡Salud!", which means...', options: ['Drink!', 'Bottoms up!', 'To your health!', 'More!'], correctAnswer: 'To your health!' },
    ]
  },
  {
    topicId: 'topic-3-4', // At the Market
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Where do you buy bread?', options: ['Carnicería', 'Pescadería', 'Panadería', 'Frutería'], correctAnswer: 'Panadería' },
      { id: 'q2', type: 'fill-in-the-blank', prompt: 'What is "un kilo de..."?', sentenceParts: ["A ", " of..."], correctAnswer: 'kilo' },
      { id: 'q3', type: 'listening', prompt: 'Where would you go to buy what you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=carne', options: ['Dairy', 'Butcher shop', 'Bakery', 'Produce stand'], correctAnswer: 'Butcher shop' },
      { id: 'q4', type: 'speech', prompt: 'Say "I want to buy cheese"', sentence: 'Quiero comprar queso' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does "fresco" mean when talking about food?', options: ['Frozen', 'Fresh', 'Expensive', 'Cheap'], correctAnswer: 'Fresh' },
      { id: 'q6', type: 'word-bank', prompt: 'Ask "How much does it cost?"', sentenceToTranslate: 'How much does it cost?', wordBank: ['¿', 'Cuánto', 'cuesta', 'es', 'son', '?'], correctAnswer: '¿Cuánto cuesta?' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is "una docena de huevos"?', options: ['A box of eggs', 'A dozen eggs', 'Six eggs', 'Two eggs'], correctAnswer: 'A dozen eggs' },
      { id: 'q8', type: 'multiple-choice', prompt: 'A "pescadería" sells...', options: ['Cheese', 'Pastries', 'Fish', 'Vegetables'], correctAnswer: 'Fish' },
      { id: 'q9', type: 'listening', prompt: 'What might you put your items in?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=bolsa', options: ['A bag', 'A box', 'A bottle', 'A package'], correctAnswer: 'A bag' },
      { id: 'q10', type: 'multiple-choice', prompt: 'How do you say "Do you have...?"', options: ['¿Tiene...?', '¿Quiere...?', '¿Puede...?', '¿Es...?'], correctAnswer: '¿Tiene...?' },
    ]
  },
  // Unit 4
  {
    topicId: 'topic-4-1', // Directions
    questions: [
      { id: 'q1', type: 'listening', prompt: 'What direction do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=a%20la%20derecha', options: ['To the left', 'To the right', 'Straight ahead', 'Here'], correctAnswer: 'To the right' },
      { id: 'q2', type: 'multiple-choice', prompt: 'What does "todo recto" mean?', options: ['Turn back', 'Stop here', 'Go straight ahead', 'Turn left'], correctAnswer: 'Go straight ahead' },
      { id: 'q3', type: 'multiple-choice', prompt: '"La calle" means...', options: ['The corner', 'The building', 'The street', 'The square'], correctAnswer: 'The street' },
      { id: 'q4', type: 'word-bank', prompt: 'Ask "Where is the bank?"', sentenceToTranslate: 'Where is the bank?', wordBank: ['¿', 'Dónde', 'está', 'el', 'banco', 'la', 'calle', '?'], correctAnswer: '¿Dónde está el banco?' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does "cerca de" mean?', options: ['Far from', 'Next to', 'Near to', 'In front of'], correctAnswer: 'Near to' },
      { id: 'q6', type: 'fill-in-the-blank', prompt: 'The opposite of "lejos de" (far from) is...', sentenceParts: ["", " de"], correctAnswer: 'cerca' },
      { id: 'q7', type: 'speech', prompt: 'Tell someone "cross the street"', sentence: 'Cruza la calle' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is "la esquina"?', options: ['The traffic light', 'The crosswalk', 'The sidewalk', 'The corner'], correctAnswer: 'The corner' },
      { id: 'q9', type: 'listening', prompt: 'What phrase do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=al%20final%20de', options: ['At the start of', 'In the middle of', 'At the end of', 'Next to'], correctAnswer: 'At the end of' },
      { id: 'q10', type: 'multiple-choice', prompt: 'How do you say "It is next to the pharmacy"?', options: ['Está lejos de la farmacia', 'Está enfrente de la farmacia', 'Está detrás de la farmacia', 'Está al lado de la farmacia'], correctAnswer: 'Está al lado de la farmacia' },
    ]
  },
  {
    topicId: 'topic-4-2', // Transport
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is a "billete de ida y vuelta"?', options: ['A single ticket', 'A return ticket', 'A bus ticket', 'A train ticket'], correctAnswer: 'A return ticket' },
      { id: 'q2', type: 'listening', prompt: 'What place do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=parada%20de%20autobus', options: ['Train station', 'Bus stop', 'Airport', 'Port'], correctAnswer: 'Bus stop' },
      { id: 'q3', type: 'multiple-choice', prompt: 'The "metro" is the...', options: ['Taxi', 'Subway/Underground', 'Tram', 'Ferry'], correctAnswer: 'Subway/Underground' },
      { id: 'q4', type: 'speech', prompt: 'Say "I need a taxi"', sentence: 'Necesito un taxi' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does "el próximo tren" mean?', options: ['The last train', 'The fast train', 'The next train', 'The late train'], correctAnswer: 'The next train' },
      { id: 'q6', type: 'word-bank', prompt: 'Translate "The plane leaves from the airport"', sentenceToTranslate: 'The plane leaves from the airport', wordBank: ['El', 'avión', 'sale', 'del', 'aeropuerto', 'estación', '.'], correctAnswer: 'El avión sale del aeropuerto.' },
      { id: 'q7', type: 'multiple-choice', prompt: 'How do you say "I travel by car"?', options: ['Viajo en tren', 'Viajo en avión', 'Viajo en coche', 'Viajo en barco'], correctAnswer: 'Viajo en coche' },
      { id: 'q8', type: 'fill-in-the-blank', prompt: 'What is "el andén"?', sentenceParts: ["The ", ""], correctAnswer: 'platform' },
      { id: 'q9', type: 'listening', prompt: 'What vehicle do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=barco', options: ['Bicycle', 'Motorcycle', 'Car', 'Boat'], correctAnswer: 'Boat' },
      { id: 'q10', type: 'multiple-choice', prompt: 'To ask "What time does it leave?", you say...', options: ['¿A qué hora llega?', '¿A qué hora sale?', '¿Cuánto cuesta?', '¿Dónde está?'], correctAnswer: '¿A qué hora sale?' },
    ]
  },
  {
    topicId: 'topic-4-3', // Airport
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is "la tarjeta de embarque"?', options: ['Passport', 'Boarding pass', 'ID card', 'Luggage tag'], correctAnswer: 'Boarding pass' },
      { id: 'q2', type: 'listening', prompt: 'What do you hear?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=vuelo', options: ['The flight', 'The airplane', 'The pilot', 'The destination'], correctAnswer: 'The flight' },
      { id: 'q3', type: 'multiple-choice', prompt: 'The place where you check in your luggage is...', options: ['La puerta de embarque', 'El control de seguridad', 'El mostrador de facturación', 'La recogida de equipaje'], correctAnswer: 'El mostrador de facturación' },
      { id: 'q4', type: 'multiple-choice', prompt: 'What does "el equipaje de mano" refer to?', options: ['Checked luggage', 'Hand luggage/carry-on', 'Excess baggage', 'Lost luggage'], correctAnswer: 'Hand luggage/carry-on' },
      { id: 'q5', type: 'fill-in-the-blank', prompt: 'How do you say "Gate 5"?', sentenceParts: ["", " 5"], correctAnswer: 'Puerta' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The "control de pasaportes" is...', options: ['The duty-free shop', 'The security check', 'The passport control', 'The information desk'], correctAnswer: 'The passport control' },
      { id: 'q7', type: 'speech', prompt: 'Say "My flight is delayed"', sentence: 'Mi vuelo está retrasado' },
      { id: 'q8', type: 'listening', prompt: 'What part of the plane is this?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=asiento', options: ['Seat', 'Window', 'Aisle', 'Row'], correctAnswer: 'Seat' },
      { id: 'q9', type: 'word-bank', prompt: 'Ask for a window seat', sentenceToTranslate: 'a window seat, please', wordBank: ['un', 'asiento', 'de', 'ventana', 'pasillo', ',', 'por', 'favor'], correctAnswer: 'un asiento de ventana, por favor' },
      { id: 'q10', type: 'multiple-choice', prompt: 'Where do you collect your bags after the flight?', options: ['En la aduana', 'En la sala de espera', 'En la recogida de equipaje', 'En el mostrador de información'], correctAnswer: 'En la recogida de equipaje' },
    ]
  },
  // Unit 5
  {
    topicId: 'topic-5-1', // Past Tense
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Which tense is used for completed actions in the past?', options: ['Preterite', 'Imperfect', 'Present', 'Future'], correctAnswer: 'Preterite' },
      { id: 'q2', type: 'speech', prompt: 'Say "I ate an apple"', sentence: 'Comí una manzana' },
      { id: 'q3', type: 'multiple-choice', prompt: 'The imperfect tense is used for...', options: ['Actions that happened once', 'Descriptions and repeated actions in the past', 'Actions happening now', 'Actions that will happen'], correctAnswer: 'Descriptions and repeated actions in the past' },
      { id: 'q4', type: 'listening', prompt: 'Which phrase describes a past state?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=era%20alto', options: ['He was tall', 'He is tall', 'He will be tall', 'He might be tall'], correctAnswer: 'He was tall' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What is the preterite "yo" form of "ir" (to go)?', options: ['Iba', 'Fui', 'Voy', 'Iré'], correctAnswer: 'Fui' },
      { id: 'q6', type: 'word-bank', prompt: 'Translate "I went yesterday"', sentenceToTranslate: 'I went yesterday', wordBank: ['Fui', 'ayer', 'Iba', 'mañana', '.'], correctAnswer: 'Fui ayer.' },
      { id: 'q7', type: 'multiple-choice', prompt: 'Translate "We used to live in Spain"', options: ['Vivimos en España', 'Viviremos en España', 'Vivíamos en España', 'Hemos vivido en España'], correctAnswer: 'Vivíamos en España' },
      { id: 'q8', type: 'fill-in-the-blank', prompt: 'The preterite "ellos" form of "hablar" (to talk) is...', sentenceParts: ["habl", ""], correctAnswer: 'aron' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What does "anoche" mean?', options: ['Last night', 'Last week', 'Last year', 'The day before yesterday'], correctAnswer: 'Last night' },
      { id: 'q10', type: 'multiple-choice', prompt: '"Cuando era niño..." ("When I was a child...") is a common indicator for which tense?', options: ['Preterite', 'Imperfect', 'Present Perfect', 'Future'], correctAnswer: 'Imperfect' },
    ]
  },
  {
    topicId: 'topic-5-2', // Future Tense
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you form the simple future tense in Spanish?', options: ['Use "ir a" + infinitive', 'Add endings to the infinitive', 'Use "haber" + past participle', 'Use endings on the stem'], correctAnswer: 'Add endings to the infinitive' },
      { id: 'q2', type: 'listening', prompt: 'What does this person say they will do?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=hablar%C3%A9', options: ['I speak', 'I will speak', 'I was speaking', 'I have spoken'], correctAnswer: 'I will speak' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is the future "tú" form of "comer"?', options: ['Comes', 'Comías', 'Comerías', 'Comerás'], correctAnswer: 'Comerás' },
      { id: 'q4', type: 'multiple-choice', prompt: 'The verb "hacer" is irregular in the future. What is the future stem?', options: ['Hac-', 'Hec-', 'Har-', 'Haz-'], correctAnswer: 'Har-' },
      { id: 'q5', type: 'speech', prompt: 'Say "They will live in Mexico"', sentence: 'Vivirán en México' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The phrase "ir a + infinitive" is often used for what?', options: ['The immediate future', 'The distant past', 'The conditional', 'The subjunctive'], correctAnswer: 'The immediate future' },
      { id: 'q7', type: 'word-bank', prompt: 'Translate "We are going to travel"', sentenceToTranslate: 'We are going to travel', wordBank: ['Vamos', 'a', 'viajar', 'Viajaremos', 'Viajamos'], correctAnswer: 'Vamos a viajar' },
      { id: 'q8', type: 'fill-in-the-blank', prompt: '"Mañana" means...', sentenceParts: ["", ""], correctAnswer: 'Tomorrow' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The future "yo" form of "tener" (to have) is...', options: ['Teneré', 'Tengo', 'Tendré', 'Tuve'], correctAnswer: 'Tendré' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What does "El próximo año" mean?', options: ['Last year', 'This year', 'Next year', 'Every year'], correctAnswer: 'Next year' },
    ]
  },
  {
    topicId: 'topic-5-3', // Making Plans
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you ask "What are you doing on Saturday?"', options: ['¿Qué haces el sábado?', '¿Qué hiciste el sábado?', '¿Qué harás el sábado?', 'All are possible depending on context'], correctAnswer: 'All are possible depending on context' },
      { id: 'q2', type: 'listening', prompt: 'What is being suggested?', audioUrl: 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=es&q=te%20gustar%C3%ADa%20ir%20al%20cine', options: ['Did you go to the cinema?', 'Do you like the cinema?', 'Would you like to go to the cinema?', 'Will you go to the cinema?'], correctAnswer: 'Would you like to go to the cinema?' },
      { id: 'q3', type: 'multiple-choice', prompt: 'How do you accept an invitation with "Yes, I would love to!"?', options: ['No, gracias.', 'Tal vez.', 'Sí, me encantaría.', 'No puedo.'], correctAnswer: 'Sí, me encantaría.' },
      { id: 'q4', type: 'word-bank', prompt: 'Ask "What time do we meet?"', sentenceToTranslate: 'What time do we meet?', wordBank: ['¿', 'A', 'qué', 'hora', 'quedamos', 'Dónde', '?'], correctAnswer: '¿A qué hora quedamos?' },
      { id: 'q5', type: 'speech', prompt: 'Decline an invitation by saying "Sorry, I can\'t."', sentence: 'Lo siento, no puedo.' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What does "Quedamos en el café" mean?', options: ["Let's meet at the café.", 'We are in the café.', 'We were at the café.', 'We will be at the café.'], correctAnswer: "Let's meet at the café." },
      { id: 'q7', type: 'multiple-choice', prompt: 'How do you suggest "Let\'s go to the beach"?', options: ['¿Fuimos a la playa?', '¿Vamos a la playa?', '¿Íbamos a la playa?', '¿Iremos a la playa?'], correctAnswer: '¿Vamos a la playa?' },
      { id: 'q8', type: 'fill-in-the-blank', prompt: 'The phrase "Tengo un ___" is a way to say you have a previous plan.', sentenceParts: ["Tengo un ", ""], correctAnswer: 'compromiso' },
      { id: 'q9', type: 'multiple-choice', prompt: 'How would you ask "Are you free this evening?"', options: ['¿Estás ocupado esta noche?', '¿Estás libre esta noche?', '¿Estuviste libre anoche?', '¿Estarás libre mañana?'], correctAnswer: '¿Estás libre esta noche?' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a good response to "Nos vemos a las 8"? (See you at 8)', options: ['Adiós', 'Vale', 'Lo siento', 'No sé'], correctAnswer: 'Vale' },
    ]
  },
];

