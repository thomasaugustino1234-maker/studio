export type Topic = {
  id: string;
  title: string;
  iconName: string; // Lucide icon name
  status: 'locked' | 'active' | 'completed';
};

export type Unit = {
  id: string;
  unitNumber: number;
  title: string;
  topics: Topic[];
};

export const questsData: Unit[] = [
  {
    id: 'unit-1',
    unitNumber: 1,
    title: 'Form basic sentences',
    topics: [
      { id: 'topic-1-1', title: 'Greetings', iconName: 'Hand', status: 'completed' },
      { id: 'topic-1-2', title: 'The Alphabet', iconName: 'CaseSensitive', status: 'completed' },
      { id: 'topic-1-3', title: 'Common Phrases', iconName: 'MessageSquare', status: 'completed' },
      { id: 'topic-1-4', title: 'Basic Verbs', iconName: 'Languages', status: 'active' },
    ],
  },
  {
    id: 'unit-2',
    unitNumber: 2,
    title: 'Talk about people',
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
    topics: [
        { id: 'topic-5-1', title: 'Past Tense', iconName: 'ClockRewind', status: 'locked' },
        { id: 'topic-5-2', title: 'Future Tense', iconName: 'ClockForward', status: 'locked' },
        { id: 'topic-5-3', title: 'Making Plans', iconName: 'Calendar', status: 'locked' },
    ],
  },
];
