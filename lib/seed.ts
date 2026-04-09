import mongoose from 'mongoose';
import Offer from './models/Offer';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://your-connection-string-here';

const offers = [
  {
    title: 'AdultFriendFinder',
    subtitle: "World's largest adult dating site",
    imageUrl: 'https://picsum.photos/seed/1/400/250',
    affiliateLink: 'https://example.com/offer/1',
    badge: 'HOT',
    order: 1,
    isActive: true,
  },
  {
    title: 'Ashley Madison',
    subtitle: 'Discreet affairs guaranteed',
    imageUrl: 'https://picsum.photos/seed/2/400/250',
    affiliateLink: 'https://example.com/offer/2',
    badge: 'HOT',
    order: 2,
    isActive: true,
  },
  {
    title: 'BeNaughty',
    subtitle: 'Flirt, chat and hook up',
    imageUrl: 'https://picsum.photos/seed/3/400/250',
    affiliateLink: 'https://example.com/offer/3',
    badge: 'NEW',
    order: 3,
    isActive: true,
  },
  {
    title: 'Victoria Milan',
    subtitle: 'For the ones who dare',
    imageUrl: 'https://picsum.photos/seed/4/400/250',
    affiliateLink: 'https://example.com/offer/4',
    badge: null,
    order: 4,
    isActive: true,
  },
  {
    title: 'Fling.com',
    subtitle: 'Find local hookups fast',
    imageUrl: 'https://picsum.photos/seed/5/400/250',
    affiliateLink: 'https://example.com/offer/5',
    badge: 'HOT',
    order: 5,
    isActive: true,
  },
  {
    title: 'AdultMatchMaker',
    subtitle: "Australia's #1 adult site",
    imageUrl: 'https://picsum.photos/seed/6/400/250',
    affiliateLink: 'https://example.com/offer/6',
    badge: null,
    order: 6,
    isActive: true,
  },
  {
    title: 'Passion.com',
    subtitle: 'Where desires come true',
    imageUrl: 'https://picsum.photos/seed/7/400/250',
    affiliateLink: 'https://example.com/offer/7',
    badge: 'NEW',
    order: 7,
    isActive: true,
  },
  {
    title: 'FriendFinderX',
    subtitle: 'Hot singles near you',
    imageUrl: 'https://picsum.photos/seed/8/400/250',
    affiliateLink: 'https://example.com/offer/8',
    badge: null,
    order: 8,
    isActive: true,
  },
  {
    title: 'Flirt.com',
    subtitle: 'Start flirting today',
    imageUrl: 'https://picsum.photos/seed/9/400/250',
    affiliateLink: 'https://example.com/offer/9',
    badge: 'NEW',
    order: 9,
    isActive: true,
  },
  {
    title: 'ImLive',
    subtitle: 'Live adult entertainment',
    imageUrl: 'https://picsum.photos/seed/10/400/250',
    affiliateLink: 'https://example.com/offer/10',
    badge: 'HOT',
    order: 10,
    isActive: true,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Offer.deleteMany({});
  await Offer.insertMany(offers);
  console.log('Seeded 10 offers');
  await mongoose.disconnect();
}

seed().catch(console.error);
