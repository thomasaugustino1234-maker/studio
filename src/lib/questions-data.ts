export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface TopicQuestions {
  topicId: string;
  questions: Question[];
}

export const questionsByTopic: TopicQuestions[] = [
  {
    topicId: 'topic-1-1',
    questions: [
      { id: 'q1', question: 'Translate "Hello"', options: ['Adiós', 'Hola', 'Gracias', 'Sí'], correctAnswer: 'Hola' },
      { id: 'q2', question: 'Translate "Goodbye"', options: ['Adiós', 'Hola', 'Gracias', 'Sí'], correctAnswer: 'Adiós' },
      { id: 'q3', question: 'Translate "Thank you"', options: ['Adiós', 'Hola', 'Gracias', 'Sí'], correctAnswer: 'Gracias' },
      { id: 'q4', question: 'Translate "Yes"', options: ['Adiós', 'Hola', 'Gracias', 'Sí'], correctAnswer: 'Sí' },
      { id: 'q5', question: 'What does "Buenos días" mean?', options: ['Good evening', 'Good afternoon', 'Good morning', 'Good night'], correctAnswer: 'Good morning' },
      { id: 'q6', question: 'What does "Buenas noches" mean?', options: ['Good evening', 'Good afternoon', 'Good morning', 'Good night'], correctAnswer: 'Good night' },
      { id: 'q7', question: 'How do you say "Please"?', options: ['Lo siento', 'Por favor', 'De nada', 'Disculpe'], correctAnswer: 'Por favor' },
      { id: 'q8', question: 'How do you say "I\'m sorry"?', options: ['Lo siento', 'Por favor', 'De nada', 'Disculpe'], correctAnswer: 'Lo siento' },
      { id: 'q9', question: 'How do you say "You\'re welcome"?', options: ['Lo siento', 'Por favor', 'De nada', 'Disculpe'], correctAnswer: 'De nada' },
      { id: 'q10', question: 'How do you say "Excuse me"?', options: ['Lo siento', 'Por favor', 'De nada', 'Disculpe'], correctAnswer: 'Disculpe' },
    ]
  },
   {
    topicId: 'topic-1-2',
    questions: [
        { id: 'q1', question: 'What letter is "A"?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A' },
        { id: 'q2', question: 'What letter is "B"?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'B' },
        { id: 'q3', question: 'What letter is "C"?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'C' },
        { id: 'q4', question: 'What letter is "D"?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'D' },
        { id: 'q5', question: 'What letter is "E"?', options: ['E', 'F', 'G', 'H'], correctAnswer: 'E' },
        { id: 'q6', question: 'What letter is "F"?', options: ['E', 'F', 'G', 'H'], correctAnswer: 'F' },
        { id: 'q7', question: 'What letter is "G"?', options: ['E', 'F', 'G', 'H'], correctAnswer: 'G' },
        { id: 'q8', question: 'What letter is "H"?', options: ['E', 'F', 'G', 'H'], correctAnswer: 'H' },
        { id: 'q9', question: 'What letter is "I"?', options: ['I', 'J', 'K', 'L'], correctAnswer: 'I' },
        { id: 'q10', question: 'What letter is "J"?', options: ['I', 'J', 'K', 'L'], correctAnswer: 'J' },
    ]
  },
  {
    topicId: 'topic-1-3',
    questions: [
        { id: 'q1', question: 'Translate "How are you?"', options: ['¿Cómo estás?', '¿Qué tal?', '¿Cómo te va?', 'All of the above'], correctAnswer: 'All of the above' },
        { id: 'q2', question: 'Translate "My name is..."', options: ['Me llamo...', 'Mi nombre es...', 'Soy...', 'All of the above'], correctAnswer: 'All of the above' },
        { id: 'q3', question: 'Translate "Nice to meet you"', options: ['Mucho gusto', 'Encantado/a', 'Igualmente', 'All of the above'], correctAnswer: 'All of the above' },
        { id: 'q4', question: 'Translate "Where are you from?"', options: ['¿De dónde eres?', '¿De dónde es usted?', 'Both are correct', 'None are correct'], correctAnswer: 'Both are correct' },
        { id: 'q5', question: 'Translate "I am from..."', options: ['Soy de...', 'Vengo de...', 'Both are correct', 'None are correct'], correctAnswer: 'Soy de...' },
        { id: 'q6', question: 'Translate "How old are you?"', options: ['¿Cuántos años tienes?', '¿Qué edad tienes?', 'Both are correct', 'None are correct'], correctAnswer: 'Both are correct' },
        { id: 'q7', question: 'Translate "I am ... years old"', options: ['Tengo ... años', 'Mi edad es ... años', 'Both are correct', 'None are correct'], correctAnswer: 'Tengo ... años' },
        { id: 'q8', question: 'Translate "What do you do?"', options: ['¿A qué te dedicas?', '¿En qué trabajas?', 'Both are correct', 'None are correct'], correctAnswer: 'Both are correct' },
        { id: 'q9', question: 'Translate "I am a..."', options: ['Soy...', 'Trabajo como...', 'Both are correct', 'None are correct'], correctAnswer: 'Soy...' },
        { id: 'q10', question: 'Translate "Do you speak English?"', options: ['¿Hablas inglés?', '¿Habla usted inglés?', 'Both are correct', 'None are correct'], correctAnswer: 'Both are correct' },
    ]
  },
  {
    topicId: 'topic-1-4',
    questions: [
        { id: 'q1', question: 'Translate "to be"', options: ['Ser/Estar', 'Tener', 'Hacer', 'Ir'], correctAnswer: 'Ser/Estar' },
        { id: 'q2', question: 'Translate "to have"', options: ['Ser/Estar', 'Tener', 'Hacer', 'Ir'], correctAnswer: 'Tener' },
        { id: 'q3', question: 'Translate "to do/make"', options: ['Ser/Estar', 'Tener', 'Hacer', 'Ir'], correctAnswer: 'Hacer' },
        { id: 'q4', question: 'Translate "to go"', options: ['Ser/Estar', 'Tener', 'Hacer', 'Ir'], correctAnswer: 'Ir' },
        { id: 'q5', question: 'What does "Yo como" mean?', options: ['I drink', 'I eat', 'I run', 'I sleep'], correctAnswer: 'I eat' },
        { id: 'q6', question: 'What does "Él bebe" mean?', options: ['He drinks', 'He eats', 'He runs', 'He sleeps'], correctAnswer: 'He drinks' },
        { id: 'q7', question: 'Translate "She runs"', options: ['Ella bebe', 'Ella come', 'Ella corre', 'Ella duerme'], correctAnswer: 'Ella corre' },
        { id: 'q8', question: 'Translate "I sleep"', options: ['Yo bebo', 'Yo como', 'Yo corro', 'Yo duermo'], correctAnswer: 'Yo duermo' },
        { id: 'q9', question: 'What is the verb for "to want"?', options: ['Querer', 'Poder', 'Saber', 'Ver'], correctAnswer: 'Querer' },
        { id: 'q10', question: 'What is the verb for "to be able to"?', options: ['Querer', 'Poder', 'Saber', 'Ver'], correctAnswer: 'Poder' },
    ]
  }
];
