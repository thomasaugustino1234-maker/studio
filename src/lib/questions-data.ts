export interface QuestionBase {
  id: string;
  type: 'multiple-choice' | 'fill-in-the-blank' | 'speech' | 'word-bank';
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


export type Question = MultipleChoiceQuestion | FillInTheBlankQuestion | SpeechQuestion | WordBankQuestion;


export interface TopicQuestions {
  topicId: string;
  questions: Question[];
}

export const questionsByTopic: TopicQuestions[] = [
  // Unit 1
  {
    topicId: 'topic-1-1', // Greetings
    questions: [
      { id: 'q1', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'Hello, how are you?', wordBank: ['Adiós', 'Hola', 'estás', 'Gracias', 'cómo', 'tú', '¿', '?', 'yo'], correctAnswer: '¿Hola, cómo estás?' },
      { id: 'q2', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Buenos días' },
      { id: 'q3', type: 'multiple-choice', prompt: 'How do you ask "How are you?" (informal)?', options: ['¿Qué pasa?', '¿Cómo estás?', '¿Qué tal?', '¿Cómo está usted?'], correctAnswer: '¿Cómo estás?' },
      { id: 'q4', type: 'fill-in-the-blank', prompt: "Complete the phrase for 'Nice to meet you':", sentenceParts: ["Mucho ", ""], correctAnswer: "gusto"},
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you say "Goodbye" in Spanish?', options: ['Hola', 'Adiós', 'Hasta luego', 'Nos vemos'], correctAnswer: 'Adiós' },
      { id: 'q6', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'Thank you very much.', wordBank: ["gracias", "De", "nada", "Muchas", "Por", "favor", "."], correctAnswer: "Muchas gracias."},
      { id: 'q7', type: 'multiple-choice', prompt: 'How do you respond to "Gracias"?', options: ['De nada', 'Lo siento', 'Salud', 'Adiós'], correctAnswer: 'De nada' },
      { id: 'q8', type: 'speech', prompt: 'Speak the following phrase:', sentence: 'Por favor' },
      { id: 'q9', type: 'multiple-choice', prompt: 'How do you say "I am sorry"?', options: ['Con permiso', 'Salud', 'Lo siento', 'De nada'], correctAnswer: 'Lo siento' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a common way to say "See you later"?', options: ['Adiós', 'Buenos días', 'Hasta luego', 'Hola'], correctAnswer: 'Hasta luego' },
    ]
  },
  {
    topicId: 'topic-1-2', // The Alphabet
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: "Which letter is silent in Spanish?", options: ['J', 'H', 'Y', 'W'], correctAnswer: 'H' },
      { id: 'q2', type: 'multiple-choice', prompt: "What sound does 'll' typically make in many Spanish regions?", options: ["Like 'l' in 'look'", "Like 'y' in 'yes'", "Like 'j' in 'jam'", "It's silent"], correctAnswer: "Like 'y' in 'yes'" },
      { id: 'q3', type: 'multiple-choice', prompt: "The letter 'ñ' in 'español' sounds like which English combination?", options: ['n', 'gn', 'ny', 'nh'], correctAnswer: 'ny' },
      { id: 'q4', type: 'speech', prompt: "Pronounce the word for 'ham':", sentence: 'jamón' },
      { id: 'q5', type: 'multiple-choice', prompt: "In Spanish, how is the letter 'v' often pronounced?", options: ['Exactly like English "v"', 'Similar to the letter "b"', 'Like the letter "f"', 'Like the letter "w"'], correctAnswer: 'Similar to the letter "b"' },
      { id: 'q6', type: 'fill-in-the-blank', prompt: "The name of the letter 'z' in Spanish is:", sentenceParts: ["", "eta"], correctAnswer: 'z' },
      { id: 'q7', type: 'multiple-choice', prompt: "Which letter is sometimes called 'i griega'?", options: ['i', 'j', 'y', 'll'], correctAnswer: 'y' },
      { id: 'q8', type: 'multiple-choice', prompt: "Before 'e' and 'i', the letter 'c' is pronounced like...?", options: ["the letter 'k'", "the letter 'g'", "the letter 's'", "the letter 'h'"], correctAnswer: "the letter 's'" },
      { id: 'q9', type: 'multiple-choice', prompt: "What is the name of the letter 'h' in Spanish?", options: ['eche', 'ache', 'hache', 'hota'], correctAnswer: 'hache' },
      { id: 'q10', type: 'multiple-choice', prompt: "Which of these is NOT a letter in the modern Spanish alphabet?", options: ['ñ', 'w', 'ch', 'rr'], correctAnswer: 'ch' },
    ]
  },
  {
    topicId: 'topic-1-3', // Common Phrases
    questions: [
      { id: 'q1', type: 'speech', prompt: 'Ask "What is your name?":', sentence: '¿Cómo te llamas?' },
      { id: 'q2', type: 'word-bank', prompt: 'Translate this sentence:', sentenceToTranslate: 'I don\'t understand.', options: ['No sé', 'No entiendo', 'No quiero', 'No puedo'], correctAnswer: 'No entiendo' },
      { id: 'q3', type: 'fill-in-the-blank', prompt: 'Ask "Where is the bathroom?":', sentenceParts: ["¿Dónde está el ", "?"], correctAnswer: "baño" },
      { id: 'q4', type: 'multiple-choice', prompt: 'What does "Tengo hambre" mean?', options: ['I am tired', 'I am thirsty', 'I am hungry', 'I am cold'], correctAnswer: 'I am hungry' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you ask "How much does it cost?"', options: ['¿Cuánto es?', '¿Qué es esto?', '¿Cuándo es?', '¿Por qué?'], correctAnswer: '¿Cuánto es?' },
      { id: 'q6', type: 'speech', prompt: 'Say "I need help":', sentence: 'Necesito ayuda' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is the phrase for "I love you"?', options: ['Te odio', 'Te quiero', 'Te necesito', 'Te veo'], correctAnswer: 'Te quiero' },
      { id: 'q8', type: 'multiple-choice', prompt: 'How do you say "Can you speak slower?"', options: ['¿Puede repetir?', '¿Habla inglés?', '¿Puede hablar más despacio?', 'No entiendo'], correctAnswer: '¿Puede hablar más despacio?' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What does "¡Salud!" mean when someone sneezes?', options: ['Health!', 'Cheers!', 'Bless you!', 'Be quiet!'], correctAnswer: 'Bless you!' },
      { id: 'q10', type: 'multiple-choice', prompt: 'Translate "Have a good trip!"', options: ['¡Buen provecho!', '¡Buena suerte!', '¡Buen viaje!', '¡Feliz cumpleaños!'], correctAnswer: '¡Buen viaje!' },
    ]
  },
  {
    topicId: 'topic-1-4', // Basic Verbs
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Which two verbs mean "to be" in Spanish?', options: ['Ser & Estar', 'Tener & Haber', 'Ir & Venir', 'Hacer & Poner'], correctAnswer: 'Ser & Estar' },
      { id: 'q2', type: 'multiple-choice', prompt: 'The verb "tener" means...', options: ['to want', 'to have', 'to be', 'to go'], correctAnswer: 'to have' },
      { id: 'q3', type: 'fill-in-the-blank', prompt: 'The verb "to go" is:', sentenceParts: ["", ""], correctAnswer: "Ir" },
      { id: 'q4', type: 'multiple-choice', prompt: 'How do you say "I eat"?', options: ['Yo como', 'Yo bebo', 'Yo vivo', 'Yo hablo'], correctAnswer: 'Yo como' },
      { id: 'q5', type: 'multiple-choice', prompt: 'The verb "querer" means...', options: ['to be able to', 'to know', 'to put', 'to want'], correctAnswer: 'to want' },
      { id: 'q6', type: 'speech', prompt: 'Say "I do my homework":', sentence: 'Hago mis deberes' },
      { id: 'q7', type: 'word-bank', prompt: 'Translate "She speaks"', options: ['Ella habla', 'Ella come', 'Ella vive', 'Ella va'], wordBank: ['Ella', 'habla', 'El', 'hablo', 'come', 'viven'], correctAnswer: 'Ella habla' },
      { id: 'q8', type: 'multiple-choice', prompt: 'The verb "poder" means...', options: ['to see', 'to say', 'to be able to', 'to bring'], correctAnswer: 'to be able to' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What is the "tú" form of the verb "vivir" (to live)?', options: ['Vivo', 'Vives', 'Vive', 'Vivimos'], correctAnswer: 'Vives' },
      { id: 'q10', type: 'multiple-choice', prompt: 'How do you say "We drink"?', options: ['Bebemos', 'Comemos', 'Vivimos', 'Hablamos'], correctAnswer: 'Bebemos' },
    ]
  },

  // Unit 2
  {
    topicId: 'topic-2-1', // Family
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is the word for "mother" in Spanish?', options: ['Padre', 'Hermana', 'Madre', 'Hijo'], correctAnswer: 'Madre' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "brother"?', options: ['Hermano', 'Hermana', 'Primo', 'Tío'], correctAnswer: 'Hermano' },
      { id: 'q3', type: 'word-bank', prompt: 'Translate: "my family"', sentenceToTranslate: 'My family', wordBank: ['Mi', 'familia', 'Tu', 'amigo', 'La', 'su'], correctAnswer: 'Mi familia' },
      { id: 'q4', type: 'multiple-choice', prompt: 'What does "hija" mean?', options: ['Son', 'Niece', 'Daughter', 'Aunt'], correctAnswer: 'Daughter' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you say "my family"?', options: ['Tu familia', 'Su familia', 'Mi familia', 'Nuestra familia'], correctAnswer: 'Mi familia' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What is an "esposo"?', options: ['Husband', 'Wife', 'Father', 'Son'], correctAnswer: 'Husband' },
      { id: 'q7', type: 'multiple-choice', prompt: 'The word for "cousin" (female) is...', options: ['Primo', 'Prima', 'Tía', 'Sobrina'], correctAnswer: 'Prima' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is a "sobrino"?', options: ['Nephew', 'Uncle', 'Grandson', 'Brother-in-law'], correctAnswer: 'Nephew' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The term "padres" can mean "parents" or...', options: ['Mothers', 'Fathers', 'Siblings', 'Relatives'], correctAnswer: 'Fathers' },
      { id: 'q10', type: 'multiple-choice', prompt: '"La mujer" means "the woman". What is another word for "wife"?', options: ['La amiga', 'La esposa', 'La madre', 'La niña'], correctAnswer: 'La esposa' },
    ]
  },
  {
    topicId: 'topic-2-2', // Descriptions
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you say "tall" for a male?', options: ['Alta', 'Alto', 'Bajo', 'Baja'], correctAnswer: 'Alto' },
      { id: 'q2', type: 'multiple-choice', prompt: 'The opposite of "joven" (young) is...', options: ['Viejo', 'Nuevo', 'Bueno', 'Grande'], correctAnswer: 'Viejo' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What does "pelo rubio" mean?', options: ['Brown hair', 'Black hair', 'Red hair', 'Blond hair'], correctAnswer: 'Blond hair' },
      { id: 'q4', type: 'word-bank', prompt: 'Translate: "He has green eyes"', sentenceToTranslate: 'He has green eyes', wordBank: ['Él', 'tiene', 'ojos', 'verdes', 'azules', 'Ella', 'pelo'], correctAnswer: 'Él tiene ojos verdes' },
      { id: 'q5', type: 'multiple-choice', prompt: 'Translate "He has green eyes"', options: ['Tiene ojos azules', 'Tiene ojos verdes', 'Tiene ojos marrones', 'Tiene ojos negros'], correctAnswer: 'Tiene ojos verdes' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The word "delgado" means...', options: ['Strong', 'Fat', 'Thin', 'Short'], correctAnswer: 'Thin' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is the feminine form of "trabajador" (hard-working)?', options: ['Trabajadora', 'Trabajador', 'Trabajadores', 'Trabajadoras'], correctAnswer: 'Trabajadora' },
      { id: 'q8', type: 'multiple-choice', prompt: 'How do you say "She is very intelligent"?', options: ['Es muy tonta', 'Es muy inteligente', 'Es un poco inteligente', 'Es nada inteligente'], correctAnswer: 'Es muy inteligente' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What does "serio" mean?', options: ['Funny', 'Serious', 'Happy', 'Sad'], correctAnswer: 'Serious' },
      { id: 'q10', type: 'multiple-choice', prompt: 'Which word means "short" (in height)?', options: ['Largo', 'Corto', 'Bajo', 'Pequeño'], correctAnswer: 'Bajo' },
    ]
  },
  {
    topicId: 'topic-2-3', // Professions
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Who works in a hospital?', options: ['El panadero', 'El médico', 'El bombero', 'El cartero'], correctAnswer: 'El médico' },
      { id: 'q2', type: 'multiple-choice', prompt: 'A person who teaches students is a...', options: ['Profesor', 'Abogado', 'Cocinero', 'Ingeniero'], correctAnswer: 'Profesor' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is the Spanish word for "lawyer"?', options: ['Juez', 'Policía', 'Abogado', 'Periodista'], correctAnswer: 'Abogado' },
      { id: 'q4', type: 'multiple-choice', prompt: 'A "bombero" fights what?', options: ['Crimen (crime)', 'Enfermedades (illnesses)', 'Fuego (fire)', 'La pobreza (poverty)'], correctAnswer: 'Fuego (fire)' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does a "cocinero" do?', options: ['Canta (sings)', 'Pinta (paints)', 'Escribe (writes)', 'Cocina (cooks)'], correctAnswer: 'Cocina (cooks)' },
      { id: 'q6', type: 'multiple-choice', prompt: 'How do you say "the engineer" (female)?', options: ['La ingeniero', 'La ingeniera', 'El ingeniero', 'El ingeniera'], correctAnswer: 'La ingeniera' },
      { id: 'q7', type: 'multiple-choice', prompt: 'A "periodista" works with...', options: ['Noticias (news)', 'Animales (animals)', 'Coches (cars)', 'Ropa (clothes)'], correctAnswer: 'Noticias (news)' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is the profession of someone who designs buildings?', options: ['Artista', 'Arquitecto', 'Actor', 'Autor'], correctAnswer: 'Arquitecto' },
      { id: 'q9', type: 'multiple-choice', prompt: 'Who delivers letters?', options: ['El cartero', 'El jardinero', 'El mecánico', 'El peluquero'], correctAnswer: 'El cartero' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a "científico"?', options: ['Dancer', 'Scientist', 'Secretary', 'Singer'], correctAnswer: 'Scientist' },
    ]
  },
  // Unit 3
  {
    topicId: 'topic-3-1', // Restaurant
    questions: [
      { id: 'q1', type: 'word-bank', prompt: 'Translate:', sentenceToTranslate: 'The menu, please.', wordBank: ['El', 'menú', ',', 'por', 'favor', '.', 'La', 'cuenta'], correctAnswer: 'El menú, por favor.' },
      { id: 'q2', type: 'multiple-choice', prompt: 'To order a water, you say...', options: ['Un vino', 'Un refresco', 'Una cerveza', 'Una agua'], correctAnswer: 'Una agua' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is "la cuenta"?', options: ['The food', 'The drink', 'The bill', 'The table'], correctAnswer: 'The bill' },
      { id: 'q4', type: 'multiple-choice', prompt: '"El plato principal" is the...', options: ['Appetizer', 'Dessert', 'Main course', 'Drink'], correctAnswer: 'Main course' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you say "I would like..."?', options: ['Quiero...', 'Tengo...', 'Soy...', 'Me gustaría...'], correctAnswer: 'Me gustaría...' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What is "el postre"?', options: ['The starter', 'The dessert', 'The soup', 'The salad'], correctAnswer: 'The dessert' },
      { id: 'q7', type: 'multiple-choice', prompt: 'A "camarero" is a...', options: ['Chef', 'Waiter', 'Customer', 'Manager'], correctAnswer: 'Waiter' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What does "¡Buen provecho!" mean?', options: ['Enjoy your meal!', 'Thank you!', 'Hello!', 'Goodbye!'], correctAnswer: 'Enjoy your meal!' },
      { id: 'q9', type: 'multiple-choice', prompt: 'To reserve a table, you would ask for...', options: ['Una reserva', 'Una bebida', 'Una propina', 'Un tenedor'], correctAnswer: 'Una reserva' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What are "tenedor, cuchillo, cuchara"?', options: ['Fork, knife, spoon', 'Plate, glass, napkin', 'Salt, pepper, sugar', 'Breakfast, lunch, dinner'], correctAnswer: 'Fork, knife, spoon' },
    ]
  },
  {
    topicId: 'topic-3-2', // Fruits & Veg
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is a "manzana"?', options: ['Pear', 'Apple', 'Banana', 'Orange'], correctAnswer: 'Apple' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "grapes" in Spanish?', options: ['Fresas', 'Uvas', 'Cerezas', 'Limones'], correctAnswer: 'Uvas' },
      { id: 'q3', type: 'multiple-choice', prompt: 'Which of these is a citrus fruit?', options: ['Plátano', 'Naranja', 'Pera', 'Sandía'], correctAnswer: 'Naranja' },
      { id: 'q4', type: 'multiple-choice', prompt: 'What is a "lechuga"?', options: ['Tomato', 'Potato', 'Lettuce', 'Onion'], correctAnswer: 'Lettuce' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you say "potato"?', options: ['Tomate', 'Cebolla', 'Zanahoria', 'Patata'], correctAnswer: 'Patata' },
      { id: 'q6', type: 'multiple-choice', prompt: 'A "zanahoria" is what color?', options: ['Rojo (red)', 'Verde (green)', 'Naranja (orange)', 'Amarillo (yellow)'], correctAnswer: 'Naranja (orange)' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is a "fresa"?', options: ['Blueberry', 'Raspberry', 'Strawberry', 'Cherry'], correctAnswer: 'Strawberry' },
      { id: 'q8', type: 'multiple-choice', prompt: 'Which vegetable is a primary ingredient in gazpacho?', options: ['El pepino (cucumber)', 'El pimiento (pepper)', 'El tomate (tomato)', 'La cebolla (onion)'], correctAnswer: 'El tomate (tomato)' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The word "ajo" means...', options: ['Garlic', 'Mushroom', 'Corn', 'Pea'], correctAnswer: 'Garlic' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a "plátano"?', options: ['Pineapple', 'Watermelon', 'Banana', 'Peach'], correctAnswer: 'Banana' },
    ]
  },
  {
    topicId: 'topic-3-3', // Drinks
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is "leche"?', options: ['Juice', 'Water', 'Milk', 'Soda'], correctAnswer: 'Milk' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you ask for an orange juice?', options: ['Un zumo de manzana', 'Un zumo de naranja', 'Un zumo de piña', 'Un zumo de uva'], correctAnswer: 'Un zumo de naranja' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is "vino tinto"?', options: ['White wine', 'Rose wine', 'Red wine', 'Sparkling wine'], correctAnswer: 'Red wine' },
      { id: 'q4', type: 'multiple-choice', prompt: 'A "cerveza" is a...', options: ['Coffee', 'Tea', 'Beer', 'Soft drink'], correctAnswer: 'Beer' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you order a coffee with milk?', options: ['Un café solo', 'Un cortado', 'Un café con leche', 'Un carajillo'], correctAnswer: 'Un café con leche' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What does "agua sin gas" mean?', options: ['Sparkling water', 'Still water', 'Hot water', 'Cold water'], correctAnswer: 'Still water' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is a "refresco"?', options: ['A hot drink', 'An alcoholic drink', 'A soft drink', 'A smoothie'], correctAnswer: 'A soft drink' },
      { id: 'q8', type: 'multiple-choice', prompt: 'How do you say "a cup of tea"?', options: ['Una taza de café', 'Un vaso de leche', 'Una taza de té', 'Una copa de vino'], correctAnswer: 'Una taza de té' },
      { id: 'q9', type: 'multiple-choice', prompt: 'A "batido" is a...', options: ['Milkshake/smoothie', 'Hot chocolate', 'Lemonade', 'Ice tea'], correctAnswer: 'Milkshake/smoothie' },
      { id: 'q10', type: 'multiple-choice', prompt: 'To make a toast, you can say "¡Salud!", which means...', options: ['Drink!', 'Bottoms up!', 'To your health!', 'More!'], correctAnswer: 'To your health!' },
    ]
  },
  {
    topicId: 'topic-3-4', // At the Market
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Where do you buy bread?', options: ['Carnicería', 'Pescadería', 'Panadería', 'Frutería'], correctAnswer: 'Panadería' },
      { id: 'q2', type: 'multiple-choice', prompt: 'What is "un kilo de..."?', options: ['A liter of...', 'A dozen of...', 'A kilo of...', 'A gram of...'], correctAnswer: 'A kilo of...' },
      { id: 'q3', type: 'multiple-choice', prompt: 'To buy meat, you go to the...', options: ['Lechería', 'Carnicería', 'Pastelería', 'Verdulería'], correctAnswer: 'Carnicería' },
      { id: 'q4', type: 'multiple-choice', prompt: 'How do you say "I want to buy..."?', options: ['Quiero ver...', 'Quiero comer...', 'Quiero pagar...', 'Quiero comprar...'], correctAnswer: 'Quiero comprar...' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does "fresco" mean when talking about food?', options: ['Frozen', 'Fresh', 'Expensive', 'Cheap'], correctAnswer: 'Fresh' },
      { id: 'q6', type: 'multiple-choice', prompt: 'How do you ask for the price?', options: ['¿Qué es?', '¿Dónde está?', '¿Cuánto cuesta?', '¿Cuándo abre?'], correctAnswer: '¿Cuánto cuesta?' },
      { id: 'q7', type: 'multiple-choice', prompt: 'What is "una docena de huevos"?', options: ['A box of eggs', 'A dozen eggs', 'Six eggs', 'Two eggs'], correctAnswer: 'A dozen eggs' },
      { id: 'q8', type: 'multiple-choice', prompt: 'A "pescadería" sells...', options: ['Cheese', 'Pastries', 'Fish', 'Vegetables'], correctAnswer: 'Fish' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What might you put your items in?', options: ['Una bolsa', 'Una caja', 'Una botella', 'Un paquete'], correctAnswer: 'Una bolsa' },
      { id: 'q10', type: 'multiple-choice', prompt: 'How do you say "Do you have...?"', options: ['¿Tiene...?', '¿Quiere...?', '¿Puede...?', '¿Es...?'], correctAnswer: '¿Tiene...?' },
    ]
  },
  // Unit 4
  {
    topicId: 'topic-4-1', // Directions
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you say "to the right"?', options: ['A la izquierda', 'A la derecha', 'Todo recto', 'Aquí'], correctAnswer: 'A la derecha' },
      { id: 'q2', type: 'multiple-choice', prompt: 'What does "todo recto" mean?', options: ['Turn back', 'Stop here', 'Go straight ahead', 'Turn left'], correctAnswer: 'Go straight ahead' },
      { id: 'q3', type: 'multiple-choice', prompt: '"La calle" means...', options: ['The corner', 'The building', 'The street', 'The square'], correctAnswer: 'The street' },
      { id: 'q4', type: 'multiple-choice', prompt: 'How would you ask "Where is the bank?"', options: ['¿Dónde está el banco?', '¿Cuándo abre el banco?', '¿Cómo voy al banco?', '¿Qué es un banco?'], correctAnswer: '¿Dónde está el banco?' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does "cerca de" mean?', options: ['Far from', 'Next to', 'Near to', 'In front of'], correctAnswer: 'Near to' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The opposite of "lejos de" (far from) is...', options: ['Cerca de', 'Al lado de', 'Enfrente de', 'Detrás de'], correctAnswer: 'Cerca de' },
      { id: 'q7', type: 'multiple-choice', prompt: 'To tell someone "cross the street", you say...', options: ['Gira la calle', 'Sigue la calle', 'Cruza la calle', 'Para en la calle'], correctAnswer: 'Cruza la calle' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is "la esquina"?', options: ['The traffic light', 'The crosswalk', 'The sidewalk', 'The corner'], correctAnswer: 'The corner' },
      { id: 'q9', type: 'multiple-choice', prompt: '"Al final de la calle" means...', options: ['At the start of the street', 'In the middle of the street', 'At the end of the street', 'Next to the street'], correctAnswer: 'At the end of the street' },
      { id: 'q10', type: 'multiple-choice', prompt: 'How do you say "It is next to the pharmacy"?', options: ['Está lejos de la farmacia', 'Está enfrente de la farmacia', 'Está detrás de la farmacia', 'Está al lado de la farmacia'], correctAnswer: 'Está al lado de la farmacia' },
    ]
  },
  {
    topicId: 'topic-4-2', // Transport
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is a "billete de ida y vuelta"?', options: ['A single ticket', 'A return ticket', 'A bus ticket', 'A train ticket'], correctAnswer: 'A return ticket' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "bus stop"?', options: ['Estación de tren', 'Parada de autobús', 'Aeropuerto', 'Puerto'], correctAnswer: 'Parada de autobús' },
      { id: 'q3', type: 'multiple-choice', prompt: 'The "metro" is the...', options: ['Taxi', 'Subway/Underground', 'Tram', 'Ferry'], correctAnswer: 'Subway/Underground' },
      { id: 'q4', type: 'multiple-choice', prompt: 'To take a taxi, you would say...', options: ['Quiero un coche', 'Necesito un taxi', 'Voy en bicicleta', 'Tomo el tren'], correctAnswer: 'Necesito un taxi' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What does "el próximo tren" mean?', options: ['The last train', 'The fast train', 'The next train', 'The late train'], correctAnswer: 'The next train' },
      { id: 'q6', type: 'multiple-choice', prompt: 'Where does the "avión" (airplane) depart from?', options: ['La estación', 'La parada', 'El puerto', 'El aeropuerto'], correctAnswer: 'El aeropuerto' },
      { id: 'q7', type: 'multiple-choice', prompt: 'How do you say "I travel by car"?', options: ['Viajo en tren', 'Viajo en avión', 'Viajo en coche', 'Viajo en barco'], correctAnswer: 'Viajo en coche' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is "el andén"?', options: ['The ticket office', 'The platform', 'The carriage', 'The exit'], correctAnswer: 'The platform' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The word "barco" means...', options: ['Bicycle', 'Motorcycle', 'Car', 'Boat'], correctAnswer: 'Boat' },
      { id: 'q10', type: 'multiple-choice', prompt: 'To ask "What time does it leave?", you say...', options: ['¿A qué hora llega?', '¿A qué hora sale?', '¿Cuánto cuesta?', '¿Dónde está?'], correctAnswer: '¿A qué hora sale?' },
    ]
  },
  {
    topicId: 'topic-4-3', // Airport
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'What is "la tarjeta de embarque"?', options: ['Passport', 'Boarding pass', 'ID card', 'Luggage tag'], correctAnswer: 'Boarding pass' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "the flight"?', options: ['El vuelo', 'El avión', 'El piloto', 'El destino'], correctAnswer: 'El vuelo' },
      { id: 'q3', type: 'multiple-choice', prompt: 'The place where you check in your luggage is...', options: ['La puerta de embarque', 'El control de seguridad', 'El mostrador de facturación', 'La recogida de equipaje'], correctAnswer: 'El mostrador de facturación' },
      { id: 'q4', type: 'multiple-choice', prompt: 'What does "el equipaje de mano" refer to?', options: ['Checked luggage', 'Hand luggage/carry-on', 'Excess baggage', 'Lost luggage'], correctAnswer: 'Hand luggage/carry-on' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you say "Gate 5"?', options: ['Vuelo 5', 'Asiento 5', 'Puerta 5', 'Terminal 5'], correctAnswer: 'Puerta 5' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The "control de pasaportes" is...', options: ['The duty-free shop', 'The security check', 'The passport control', 'The information desk'], correctAnswer: 'The passport control' },
      { id: 'q7', type: 'multiple-choice', prompt: 'A flight that is "retrasado" is...', options: ['On time', 'Cancelled', 'Delayed', 'Boarding'], correctAnswer: 'Delayed' },
      { id: 'q8', type: 'multiple-choice', prompt: 'What is your "asiento"?', options: ['Seat', 'Window', 'Aisle', 'Row'], correctAnswer: 'Seat' },
      { id: 'q9', type: 'multiple-choice', prompt: 'How do you ask for a window seat?', options: ['Un asiento de pasillo', 'Un asiento de emergencia', 'Un asiento de ventana', 'Un asiento libre'], correctAnswer: 'Un asiento de ventana' },
      { id: 'q10', type: 'multiple-choice', prompt: 'Where do you collect your bags after the flight?', options: ['En la aduana', 'En la sala de espera', 'En la recogida de equipaje', 'En el mostrador de información'], correctAnswer: 'En la recogida de equipaje' },
    ]
  },
  // Unit 5
  {
    topicId: 'topic-5-1', // Past Tense
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'Which tense is used for completed actions in the past?', options: ['Preterite', 'Imperfect', 'Present', 'Future'], correctAnswer: 'Preterite' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "I ate" (preterite)?', options: ['Yo comía', 'Yo como', 'Yo comí', 'Yo comeré'], correctAnswer: 'Yo comí' },
      { id: 'q3', type: 'multiple-choice', prompt: 'The imperfect tense is used for...', options: ['Actions that happened once', 'Descriptions and repeated actions in the past', 'Actions happening now', 'Actions that will happen'], correctAnswer: 'Descriptions and repeated actions in the past' },
      { id: 'q4', type: 'multiple-choice', prompt: 'Translate "She was tall" (description in the past)', options: ['Fue alta', 'Era alta', 'Es alta', 'Será alta'], correctAnswer: 'Era alta' },
      { id: 'q5', type: 'multiple-choice', prompt: 'What is the preterite "yo" form of "ir" (to go)?', options: ['Iba', 'Fui', 'Voy', 'Iré'], correctAnswer: 'Fui' },
      { id: 'q6', type: 'multiple-choice', prompt: '"Ayer" means...', options: ['Today', 'Tomorrow', 'Yesterday', 'Tonight'], correctAnswer: 'Yesterday' },
      { id: 'q7', type: 'multiple-choice', prompt: 'Translate "We used to live in Spain"', options: ['Vivimos en España', 'Viviremos en España', 'Vivíamos en España', 'Hemos vivido en España'], correctAnswer: 'Vivíamos en España' },
      { id: 'q8', type: 'multiple-choice', prompt: 'The preterite "ellos" form of "hablar" (to talk) is...', options: ['Hablaban', 'Hablaron', 'Hablan', 'Hablaste'], correctAnswer: 'Hablaron' },
      { id: 'q9', type: 'multiple-choice', prompt: 'What does "anoche" mean?', options: ['Last night', 'Last week', 'Last year', 'The day before yesterday'], correctAnswer: 'Last night' },
      { id: 'q10', type: 'multiple-choice', prompt: '"Cuando era niño..." ("When I was a child...") is a common indicator for which tense?', options: ['Preterite', 'Imperfect', 'Present Perfect', 'Future'], correctAnswer: 'Imperfect' },
    ]
  },
  {
    topicId: 'topic-5-2', // Future Tense
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you form the simple future tense in Spanish?', options: ['Use "ir a" + infinitive', 'Add endings to the infinitive', 'Use "haber" + past participle', 'Use endings on the stem'], correctAnswer: 'Add endings to the infinitive' },
      { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "I will speak"?', options: ['Yo hablo', 'Yo hablaré', 'Yo hablaba', 'Yo he hablado'], correctAnswer: 'Yo hablaré' },
      { id: 'q3', type: 'multiple-choice', prompt: 'What is the future "tú" form of "comer"?', options: ['Comerás', 'Comerás', 'Comerías', 'Comes'], correctAnswer: 'Comerás' },
      { id: 'q4', type: 'multiple-choice', prompt: 'The verb "hacer" is irregular in the future. What is the future stem?', options: ['Hac-', 'Hec-', 'Har-', 'Haz-'], correctAnswer: 'Har-' },
      { id: 'q5', type: 'multiple-choice', prompt: 'How do you say "They will live"?', options: ['Viven', 'Vivían', 'Vivieron', 'Vivirán'], correctAnswer: 'Vivirán' },
      { id: 'q6', type: 'multiple-choice', prompt: 'The phrase "ir a + infinitive" is often used for what?', options: ['The immediate future', 'The distant past', 'The conditional', 'The subjunctive'], correctAnswer: 'The immediate future' },
      { id: 'q7', type: 'multiple-choice', prompt: 'Translate "We are going to travel"', options: ['Viajaremos', 'Viajamos', 'Vamos a viajar', 'Viajaríamos'], correctAnswer: 'Vamos a viajar' },
      { id: 'q8', type: 'multiple-choice', prompt: '"Mañana" means...', options: ['Yesterday', 'Today', 'Tomorrow', 'Next week'], correctAnswer: 'Tomorrow' },
      { id: 'q9', type: 'multiple-choice', prompt: 'The future "yo" form of "tener" (to have) is...', options: ['Teneré', 'Tengo', 'Tendré', 'Tuve'], correctAnswer: 'Tendré' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What does "El próximo año" mean?', options: ['Last year', 'This year', 'Next year', 'Every year'], correctAnswer: 'Next year' },
    ]
  },
  {
    topicId: 'topic-5-3', // Making Plans
    questions: [
      { id: 'q1', type: 'multiple-choice', prompt: 'How do you ask "What are you doing on Saturday?"', options: ['¿Qué haces el sábado?', '¿Qué hiciste el sábado?', '¿Qué harás el sábado?', 'All are possible depending on context'], correctAnswer: 'All are possible depending on context' },
      { id: 'q2', type: 'multiple-choice', prompt: '"¿Te gustaría ir al cine?" means...', options: ['Did you go to the cinema?', 'Do you like the cinema?', 'Would you like to go to the cinema?', 'Will you go to the cinema?'], correctAnswer: 'Would you like to go to the cinema?' },
      { id: 'q3', type: 'multiple-choice', prompt: 'How do you accept an invitation with "Yes, I would love to!"?', options: ['No, gracias.', 'Tal vez.', 'Sí, me encantaría.', 'No puedo.'], correctAnswer: 'Sí, me encantaría.' },
      { id: 'q4', type: 'multiple-choice', prompt: 'How do you ask "What time do we meet?"', options: ['¿Dónde quedamos?', '¿A qué hora quedamos?', '¿Por qué quedamos?', '¿Con quién quedamos?'], correctAnswer: '¿A qué hora quedamos?' },
      { id: 'q5', type: 'multiple-choice', prompt: 'To decline an invitation, you could say...', options: ['Claro que sí.', 'Lo siento, no puedo.', '¡Qué buena idea!', 'Perfecto.'], correctAnswer: 'Lo siento, no puedo.' },
      { id: 'q6', type: 'multiple-choice', prompt: 'What does "Quedamos en el café" mean?', options: ["Let's meet at the café.", 'We are in the café.', 'We were at the café.', 'We will be at the café.'], correctAnswer: "Let's meet at the café." },
      { id: 'q7', type: 'multiple-choice', prompt: 'How do you suggest "Let\'s go to the beach"?', options: ['¿Fuimos a la playa?', '¿Vamos a la playa?', '¿Íbamos a la playa?', '¿Iremos a la playa?'], correctAnswer: '¿Vamos a la playa?' },
      { id: 'q8', type: 'multiple-choice', prompt: 'The phrase "Tengo un compromiso" is a way to say...', options: ['I have a question', 'I have a suggestion', 'I have a commitment/previous plan', 'I have a problem'], correctAnswer: 'I have a commitment/previous plan' },
      { id: 'q9', type: 'multiple-choice', prompt: 'How would you ask "Are you free this evening?"', options: ['¿Estás ocupado esta noche?', '¿Estás libre esta noche?', '¿Estuviste libre anoche?', '¿Estarás libre mañana?'], correctAnswer: '¿Estás libre esta noche?' },
      { id: 'q10', type: 'multiple-choice', prompt: 'What is a good response to "Nos vemos a las 8"? (See you at 8)', options: ['Adiós', 'Vale', 'Lo siento', 'No sé'], correctAnswer: 'Vale' },
    ]
  },
];
