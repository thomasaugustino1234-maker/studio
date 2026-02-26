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

const questsDataEs: Unit[] = [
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
      { id: 'topic-1-1-es', title: 'Greetings', iconName: 'Hand', status: 'active' },
      { id: 'topic-1-2-es', title: 'The Alphabet', iconName: 'CaseSensitive', status: 'locked' },
      { id: 'topic-1-3-es', title: 'Common Phrases', iconName: 'MessageSquare', status: 'locked' },
      { id: 'topic-1-4-es', title: 'Basic Verbs', iconName: 'Languages', status: 'locked' },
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
      { id: 'topic-2-1-es', title: 'Family', iconName: 'Users', status: 'locked' },
      { id: 'topic-2-2-es', title: 'Descriptions', iconName: 'Pen', status: 'locked' },
      { id: 'topic-2-3-es', title: 'Professions', iconName: 'Briefcase', status: 'locked' },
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
        { id: 'topic-3-1-es', title: 'Restaurant', iconName: 'UtensilsCrossed', status: 'locked' },
        { id: 'topic-3-2-es', title: 'Fruits & Veg', iconName: 'Apple', status: 'locked' },
        { id: 'topic-3-3-es', title: 'Drinks', iconName: 'GlassWater', status: 'locked' },
        { id: 'topic-3-4-es', title: 'At the Market', iconName: 'ShoppingBasket', status: 'locked' },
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
        { id: 'topic-4-1-es', title: 'Directions', iconName: 'Map', status: 'locked' },
        { id: 'topic-4-2-es', title: 'Transport', iconName: 'Bus', status: 'locked' },
        { id: 'topic-4-3-es', title: 'Airport', iconName: 'Plane', status: 'locked' },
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
        { id: 'topic-5-1-es', title: 'Past Tense', iconName: 'History', status: 'locked' },
        { id: 'topic-5-2-es', title: 'Future Tense', iconName: 'FastForward', status: 'locked' },
        { id: 'topic-5-3-es', title: 'Making Plans', iconName: 'Calendar', status: 'locked' },
    ],
  },
];


const questsDataFr: Unit[] = [
  {
    id: 'unit-1-fr',
    unitNumber: 1,
    title: 'Formuler des phrases de base',
    guidebook: {
      title: "Guide de l'unité 1 : Les bases",
      summary: "Cette unité couvre les bases essentielles du français. Vous apprendrez à saluer les gens, à vous présenter et à comprendre l'alphabet français. Nous aborderons également certaines des phrases et des verbes les plus courants dont vous aurez besoin pour les conversations de base.",
      keyConcepts: [
          "Salutations comme 'Bonjour' et 'Salut'.",
          "Dire au revoir avec 'Au revoir' et 'À plus tard'.",
          "L'alphabet français et ses prononciations.",
          "Phrases essentielles comme 'Comment tu t'appelles ?' et 'Merci'.",
          "Introduction aux verbes 'Être', 'Avoir', et 'Aller'."
      ]
    },
    topics: [
      { id: 'topic-1-1-fr', title: 'Salutations', iconName: 'Hand', status: 'active' },
      { id: 'topic-1-2-fr', title: 'L\'alphabet', iconName: 'CaseSensitive', status: 'locked' },
      { id: 'topic-1-3-fr', title: 'Phrases courantes', iconName: 'MessageSquare', status: 'locked' },
      { id: 'topic-1-4-fr', title: 'Verbes de base', iconName: 'Languages', status: 'locked' },
    ],
  },
  {
    id: 'unit-2-fr',
    unitNumber: 2,
    title: 'Parler des gens',
    guidebook: {
        title: "Guide de l'unité 2 : Décrire les gens",
        summary: "Dans cette unité, vous apprendrez à parler des gens. Cela inclut la description de votre famille, leur apparence physique et leurs professions. Vous apprendrez des adjectifs et des noms clés pour construire des phrases plus complexes.",
        keyConcepts: [
            "Vocabulaire de la famille : mère, père, frère, sœur, etc.",
            "Utilisation des adjectifs pour décrire les personnes (grand, petit, sympathique, sérieux).",
            "L'accord des adjectifs en genre et en nombre.",
            "Professions courantes comme 'médecin', 'professeur', et 'avocat'.",
            "Utilisation du verbe 'être' pour les descriptions et les professions."
        ]
    },
    topics: [
      { id: 'topic-2-1-fr', title: 'Famille', iconName: 'Users', status: 'locked' },
      { id: 'topic-2-2-fr', title: 'Descriptions', iconName: 'Pen', status: 'locked' },
      { id: 'topic-2-3-fr', title: 'Professions', iconName: 'Briefcase', status: 'locked' },
    ],
  },
];

const questsDataAr: Unit[] = [
  {
    id: 'unit-1-ar',
    unitNumber: 1,
    title: 'تكوين جمل أساسية',
    guidebook: {
      title: "دليل الوحدة 1: الأساسيات",
      summary: "تغطي هذه الوحدة أساسيات اللغة العربية. سوف تتعلم كيف تحيي الناس ، وتقدم نفسك ، وتفهم الأبجدية العربية. سنتناول أيضًا بعض العبارات والأفعال الأكثر شيوعًا التي ستحتاجها للمحادثات الأساسية.",
      keyConcepts: [
          "تحيات مثل 'مرحباً' و 'أهلاً'.",
          "الوداع مع 'مع السلامة' و 'إلى اللقاء'.",
          "الأبجدية العربية ونطقها.",
          "عبارات أساسية مثل 'ما اسمك؟' و 'شكرًا'.",
          "مقدمة للأفعال 'يكون' و 'يملك' و 'يذهب'."
      ]
    },
    topics: [
      { id: 'topic-1-1-ar', title: 'التحيات', iconName: 'Hand', status: 'active' },
      { id: 'topic-1-2-ar', title: 'الأبجدية', iconName: 'CaseSensitive', status: 'locked' },
      { id: 'topic-1-3-ar', title: 'عبارات شائعة', iconName: 'MessageSquare', status: 'locked' },
      { id: 'topic-1-4-ar', title: 'أفعال أساسية', iconName: 'Languages', status: 'locked' },
    ],
  },
   {
    id: 'unit-2-ar',
    unitNumber: 2,
    title: 'الحديث عن الناس',
    guidebook: {
        title: "دليل الوحدة 2: وصف الناس",
        summary: "في هذه الوحدة ، ستتعلم كيف تتحدث عن الناس. وهذا يشمل وصف عائلتك ومظهرهم الجسدي ومهنهم. ستتعلم الصفات والأسماء الرئيسية لبناء جمل أكثر تعقيدًا.",
        keyConcepts: [
            "مفردات العائلة: أم ، أب ، أخ ، أخت ، إلخ.",
            "استخدام الصفات لوصف الناس (طويل ، قصير ، ودود ، جاد).",
            "مطابقة الصفة مع الجنس والعدد.",
            "المهن الشائعة مثل 'طبيب' و 'معلم' و 'محامي'.",
            "استخدام الفعل 'يكون' للأوصاف والمهن."
        ]
    },
    topics: [
      { id: 'topic-2-1-ar', title: 'العائلة', iconName: 'Users', status: 'locked' },
      { id: 'topic-2-2-ar', title: 'الأوصاف', iconName: 'Pen', status: 'locked' },
      { id: 'topic-2-3-ar', title: 'المهن', iconName: 'Briefcase', status: 'locked' },
    ],
  },
];

const questsDataEn: Unit[] = [
  {
    id: 'unit-1-en',
    unitNumber: 1,
    title: 'Form basic sentences',
    guidebook: {
      title: "Unit 1 Guidebook: The Basics",
      summary: "This unit covers the absolute essentials of English. You'll learn how to greet people, introduce yourself, and understand the English alphabet. We'll also cover some of the most common phrases and verbs you'll need for basic conversations.",
      keyConcepts: [
          "Greetings like 'Hello' and 'Hi'.",
          "Saying goodbye with 'Goodbye' and 'See you later'.",
          "The English alphabet and its pronunciations.",
          "Essential phrases like 'What's your name?' and 'Thank you'.",
          "Introduction to the verbs 'To be', 'To have', and 'To want'."
      ]
    },
    topics: [
      { id: 'topic-1-1-en', title: 'Greetings', iconName: 'Hand', status: 'active' },
      { id: 'topic-1-2-en', title: 'The Alphabet', iconName: 'CaseSensitive', status: 'locked' },
      { id: 'topic-1-3-en', title: 'Common Phrases', iconName: 'MessageSquare', status: 'locked' },
      { id: 'topic-1-4-en', title: 'Basic Verbs', iconName: 'Languages', status: 'locked' },
    ],
  },
  {
    id: 'unit-2-en',
    unitNumber: 2,
    title: 'Talk about people',
    guidebook: {
        title: "Unit 2 Guidebook: Describing People",
        summary: "In this unit, you will learn how to talk about people. This includes describing your family, their physical appearance, and their professions. You'll learn key adjectives and nouns to build more complex sentences.",
        keyConcepts: [
            "Family vocabulary: mother, father, brother, sister, etc.",
            "Using adjectives to describe people (tall, short, friendly, serious).",
            "Common professions like 'doctor', 'teacher', and 'lawyer'.",
            "Using the verb 'to be' for descriptions and professions."
        ]
    },
    topics: [
      { id: 'topic-2-1-en', title: 'Family', iconName: 'Users', status: 'locked' },
      { id: 'topic-2-2-en', title: 'Descriptions', iconName: 'Pen', status: 'locked' },
      { id: 'topic-2-3-en', title: 'Professions', iconName: 'Briefcase', status: 'locked' },
    ],
  },
];

const questsDataSw: Unit[] = [
  {
    id: 'unit-1-sw',
    unitNumber: 1,
    title: 'Unda sentensi za msingi',
    guidebook: {
      title: "Mwongozo wa Sehemu ya 1: Misingi",
      summary: "Sehemu hii inashughulikia misingi muhimu ya Kiswahili. Utajifunza jinsi ya kusalimu watu, kujitambulisha, na kuelewa alfabeti ya Kiswahili. Tutashughulikia pia baadhi ya misemo na vitenzi vya kawaida utavyohitaji kwa mazungumzo ya msingi.",
      keyConcepts: [
          "Salamu kama 'Jambo' na 'Habari'.",
          "Kusema kwaheri na 'Kwaheri' na 'Tutaonana'.",
          "Alfabeti ya Kiswahili na matamshi yake.",
          "Misemo muhimu kama 'Jina lako nani?' na 'Asante'.",
          "Utangulizi wa vitenzi 'Kuwa', 'Kuwa na', na 'Kutaka'."
      ]
    },
    topics: [
      { id: 'topic-1-1-sw', title: 'Salamu', iconName: 'Hand', status: 'active' },
      { id: 'topic-1-2-sw', title: 'Alfabeti', iconName: 'CaseSensitive', status: 'locked' },
      { id: 'topic-1-3-sw', title: 'Misemo ya Kawaida', iconName: 'MessageSquare', status: 'locked' },
      { id: 'topic-1-4-sw', title: 'Vitenzi vya Msingi', iconName: 'Languages', status: 'locked' },
    ],
  },
  {
    id: 'unit-2-sw',
    unitNumber: 2,
    title: 'Zungumza kuhusu watu',
    guidebook: {
        title: "Mwongozo wa Sehemu ya 2: Kuelezea Watu",
        summary: "Katika sehemu hii, utajifunza jinsi ya kuzungumza kuhusu watu. Hii inajumuisha kuelezea familia yako, sura zao za kimwili, na taaluma zao. Utajifunza vivumishi na nomino muhimu ili kujenga sentensi ngumu zaidi.",
        keyConcepts: [
            "Msamiati wa familia: mama, baba, kaka, dada, n.k.",
            "Kutumia vivumishi kuelezea watu (mrefu, mfupi, mcheshi, makini).",
            "Taaluma za kawaida kama 'daktari', 'mwalimu', na 'wakili'.",
            "Kutumia kitenzi 'kuwa' kwa maelezo na taaluma."
        ]
    },
    topics: [
      { id: 'topic-2-1-sw', title: 'Familia', iconName: 'Users', status: 'locked' },
      { id: 'topic-2-2-sw', title: 'Maelezo', iconName: 'Pen', status: 'locked' },
      { id: 'topic-2-3-sw', title: 'Taaluma', iconName: 'Briefcase', status: 'locked' },
    ],
  },
];


const allQuestsData = {
  es: questsDataEs,
  fr: questsDataFr,
  ar: questsDataAr,
  en: questsDataEn,
  sw: questsDataSw,
};

export function getQuestsData(lang: string = 'es'): Unit[] {
  return allQuestsData[lang as keyof typeof allQuestsData] || allQuestsData.es;
}
