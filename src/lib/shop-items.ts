import { PlaceHolderImages } from './placeholder-images';

export type ShopItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
};

export const shopItems: ShopItem[] = [
  {
    id: 'double-xp',
    name: 'Double XP Boost',
    description: 'Earn double experience points for 30 minutes.',
    price: 500,
    imageId: 'shop-double-xp',
  },
  {
    id: 'streak-freeze',
    name: 'Streak Freeze',
    description: 'Protect your daily streak for one day of inactivity.',
    price: 200,
    imageId: 'shop-streak-freeze',
  },
  {
    id: 'extra-hearts',
    name: 'Extra Hearts',
    description: 'Refill your hearts to continue learning without interruption.',
    price: 350,
    imageId: 'shop-extra-hearts',
  },
  {
    id: 'timed-challenge',
    name: 'Timed Challenge',
    description: 'Unlock a special timed challenge to earn bonus XP.',
    price: 150,
    imageId: 'shop-timed-challenge',
  },
  {
    id: 'golden-parrot',
    name: 'Golden Parrot Outfit',
    description: 'A shiny golden outfit for your parrot mascot.',
    price: 1000,
    imageId: 'shop-golden-parrot',
  },
  {
    id: 'pirate-hat',
    name: 'Pirate Hat',
    description: 'A cool pirate hat for your user avatar.',
    price: 750,
    imageId: 'shop-pirate-hat',
  },
  {
    id: 'sunglasses',
    name: 'Cool Sunglasses',
    description: 'Stylish sunglasses for your avatar.',
    price: 400,
    imageId: 'shop-sunglasses',
  },
  {
    id: 'language-pack-french',
    name: 'Bonus French Lessons',
    description: 'Unlock a special pack of advanced French lessons.',
    price: 1200,
    imageId: 'shop-french-pack',
  },
  {
    id: 'language-pack-japanese',
    name: 'Bonus Japanese Lessons',
    description: 'Unlock a special pack of advanced Japanese lessons.',
    price: 1200,
    imageId: 'shop-japanese-pack',
  },
  {
    id: 'mystery-box',
    name: 'Mystery Box',
    description: 'Contains a random item from the shop!',
    price: 300,
    imageId: 'shop-mystery-box',
  },
  {
    id: 'wizard-robe',
    name: 'Wizard Robe',
    description: 'A magical wizard robe for your avatar.',
    price: 1800,
    imageId: 'shop-wizard-robe',
  },
  {
    id: 'superhero-cape',
    name: 'Superhero Cape',
    description: 'A heroic cape for your avatar to save the day!',
    price: 1800,
    imageId: 'shop-superhero-cape',
  },
  {
    id: 'tutor-bot-access',
    name: 'AI Tutor Bot',
    description: 'Unlock 24/7 access to an AI-powered language tutor.',
    price: 3000,
    imageId: 'shop-tutor-bot',
  },
   {
    id: 'pro-badge',
    name: 'Pro Badge',
    description: 'Show off your skills with a Pro badge on your profile.',
    price: 2500,
    imageId: 'shop-pro-badge',
  },
  {
    id: 'custom-theme',
    name: 'Exclusive App Theme',
    description: 'Unlock a new exclusive theme to customize your app.',
    price: 1500,
    imageId: 'shop-custom-theme',
  },
];
