export type Topic = {
  id: string;
  title: string;
  iconName: string; // Lucide icon name
  status: string; // 'locked' | 'active' | 'completed-green' | 'completed-yellow' | 'completed-red';
};

export type Unit = {
  id: string;
  unitNumber: number;
  title: string;
  guidebook: {
    title: string;
    summary: string;
    keyConcepts: string[];
  };
  topics: Topic[];
};

export const questsData: Unit[] = [
  {
    id: 'unit-1',
    unitNumber: 1,
    title: 'Form basic sentences',
    guidebook: {
      title: "Unit 1 Guidebook: The Basics",
      summary: "This unit covers the absolute essentials of Spanish. You'll learn how to greet people, introduce yourself, and understand the Spanish alphabet. We'll also cover some of the most common phrases and verbs you'll need for basic conversations.",
      keyConcepts: [
          "Greetings like 'Hola' and 'Buenos días'.",
          "Saying goodbye with 'Adiós' and 'Hasta luego'.",
          "The pronunciation of all letters in the Spanish alphabet, including special characters like 'ñ'.",
          "Essential phrases like '¿Cómo te llamas?' and 'Gracias'.",
          "Introduction to the verbs 'Ser' (to be), 'Estar' (to be), 'Tener' (to have), and 'Querer' (to want)."
      ]
    },
    topics: [
      { id: 'topic-1-1', title: 'Greetings', iconName: 'Hand', status: 'active' },
      { id: 'topic-1-2', title: 'The Alphabet', iconName: 'CaseSensitive', status: 'locked' },
      { id: 'topic-1-3', title: 'Common Phrases', iconName: 'MessageSquare', status: 'locked' },
      { id: 'topic-1-4', title: 'Basic Verbs', iconName: 'Languages', status: 'locked' },
    ],
  },
  {
    id: 'unit-2',
    unitNumber: 2,
    title: 'Talk about people',
    guidebook: {
        title: "Unit 2 Guidebook: Describing People",
        summary: "In this unit, you will learn how to talk about people. This includes describing your family, their physical appearance, and their professions. You'll learn key adjectives and nouns to build more complex sentences.",
        keyConcepts: [
            "Family vocabulary: madre, padre, hermano, hermana, etc.",
            "Using adjectives to describe people (tall, short, friendly, serious).",
            "Adjective agreement with gender and number.",
            "Common professions like 'médico', 'profesor', and 'abogado'.",
            "Using the verb 'ser' for descriptions and professions."
        ]
    },
    topics: [
      { id: 'topic-2-1', title: 'Family', iconName: 'Users', status: 'locked' },
      { id: 'topic-2-2', title: 'Descriptions', iconName: 'Pen', status: 'locked' },
      { id: 'topic-2-3', title: 'Professions', iconName: 'Briefcase', status: 'locked' },
    ],
  },
    {
    id: 'unit-3',
    unitNumber: 3,
    title: 'Order food and drink',
    guidebook: {
        title: "Unit 3 Guidebook: Food & Drink",
        summary: "Get ready to eat! This unit focuses on vocabulary for ordering food and drinks at a restaurant or shopping at a market. You'll learn the names of common foods and how to interact with waiters and vendors.",
        keyConcepts: [
            "Restaurant vocabulary: menú, cuenta, camarero.",
            "How to order food and drinks using 'Quisiera' or 'Me gustaría'.",
            "Names of common fruits, vegetables, and drinks.",
            "Vocabulary for shopping at the market, like 'kilo', 'docena', and '¿Cuánto cuesta?'.",
            "Differentiating between 'panadería', 'carnicería', and 'pescadería'."
        ]
    },
    topics: [
        { id: 'topic-3-1', title: 'Restaurant', iconName: 'UtensilsCrossed', status: 'locked' },
        { id: 'topic-3-2', title: 'Fruits & Veg', iconName: 'Apple', status: 'locked' },
        { id: 'topic-3-3', title: 'Drinks', iconName: 'GlassWater', status: 'locked' },
        { id: 'topic-3-4', title: 'At the Market', iconName: 'ShoppingBasket', status: 'locked' },
    ],
  },
  {
    id: 'unit-4',
    unitNumber: 4,
    title: 'Get around town',
    guidebook: {
        title: "Unit 4 Guidebook: Getting Around",
        summary: "This unit will help you navigate a Spanish-speaking city. You'll learn how to ask for and understand directions, as well as vocabulary related to different modes of transportation and getting around the airport.",
        keyConcepts: [
            "Directional phrases: a la derecha, a la izquierda, todo recto.",
            "Prepositions of place: cerca de, lejos de, al lado de.",
            "Transportation vocabulary: autobús, tren, avión, coche.",
            "Key phrases for the airport, like 'tarjeta de embarque' and 'puerta de embarque'.",
            "Asking for directions using '¿Dónde está...?'."
        ]
    },
    topics: [
        { id: 'topic-4-1', title: 'Directions', iconName: 'Map', status: 'locked' },
        { id: 'topic-4-2', title: 'Transport', iconName: 'Bus', status: 'locked' },
        { id: 'topic-4-3', title: 'Airport', iconName: 'Plane', status: 'locked' },
    ],
  },
    {
    id: 'unit-5',
    unitNumber: 5,
    title: 'Talk about time',
    guidebook: {
        title: "Unit 5 Guidebook: Talking About Time",
        summary: "Let's talk about time! This unit introduces you to past and future tenses, which are crucial for telling stories and making plans. You will learn the difference between the preterite and imperfect past tenses and how to talk about future events.",
        keyConcepts: [
            "Preterite tense for completed past actions.",
            "Imperfect tense for descriptions, habits, and ongoing actions in the past.",
            "Keywords that indicate preterite ('ayer') vs. imperfect ('cuando era niño').",
            "Simple future tense ('hablaré') for promises and predictions.",
            "Informal future using 'ir a + infinitive' for plans.",
            "Vocabulary for making plans like '¿Te gustaría...?' and 'Quedamos a las...'"
        ]
    },
    topics: [
        { id: 'topic-5-1', title: 'Past Tense', iconName: 'History', status: 'locked' },
        { id: 'topic-5-2', title: 'Future Tense', iconName: 'FastForward', status: 'locked' },
        { id: 'topic-5-3', title: 'Making Plans', iconName: 'Calendar', status: 'locked' },
    ],
  },
];
