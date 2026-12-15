import article1Cover from '../assets/resources/article-1.svg';
import article2Cover from '../assets/resources/article-2.svg';
import article3Cover from '../assets/resources/article-3.svg';
import article4Cover from '../assets/resources/article-4.svg';

/**
 * Centralized Educational Resources / Articles for Couples Health Cafe.
 *
 * Add, edit, or remove articles here. Keep content strictly educational
 * without unverified medical or scientific claims.
 */

export const RESOURCE_CATEGORIES = [
  'All',
  'Couples',
  'Women',
  'Relationships',
  'Personal Development',
  'Wellness',
];

export const resources = [
  {
    id: 'making-space-for-unhurried-conversations',
    title: 'Making Space for Unhurried Conversations as a Couple',
    category: 'Couples',
    coverImage: article1Cover,
    publishedAt: 'Sample Article — Date Editable',
    readTime: '4 min read',
    author: 'Couples Health Cafe Editorial',
    excerpt:
      'Simple ways to step away from daily logistics and create a calm, recurring moment to truly listen to each other.',
    isSample: true,
    content: [
      'Most days for modern couples are filled with schedules, errands, and quick check-ins about responsibilities. While practical coordination keeps a household running, connection often flourishes best when conversation has room to breathe.',
      'Setting aside even twenty unhurried minutes once or twice a week—without phones nearby and without trying to solve every problem at once—can shift the tone of a week. Reading a short chapter or reflection prompt together gives both partners a gentle starting point.',
      'The goal is never a flawless conversation; it is creating a welcoming habit of curiosity, patience, and genuine attention.',
    ],
  },
  {
    id: 'cultivating-clarity-in-busy-seasons',
    title: 'Cultivating Clarity and Calm in Busy Seasons of Womanhood',
    category: 'Women',
    coverImage: article2Cover,
    publishedAt: 'Sample Article — Date Editable',
    readTime: '5 min read',
    author: 'Couples Health Cafe Editorial',
    excerpt:
      'Reflections on slowing down, recognizing what truly deserves your energy, and building gentle personal boundaries.',
    isSample: true,
    content: [
      'Women frequently carry overlapping roles—professional goals, family care, friendships, and personal aspirations—often feeling stretched thin before pausing to ask what matters most in the present season.',
      'Thoughtful reading and journaling offer a quiet anchor. Taking time to reflect on personal values makes it easier to say yes with wholehearted intention and say no without lingering guilt.',
      'Growth does not require sweeping overhauls overnight; often it begins with small, compassionate adjustments to how we structure our mornings, rest, and expectations.',
    ],
  },
  {
    id: 'how-reading-together-deepens-empathy',
    title: 'How Shared Reading Sparks Meaningful Relationship Growth',
    category: 'Relationships',
    coverImage: article3Cover,
    publishedAt: 'Sample Article — Date Editable',
    readTime: '4 min read',
    author: 'Couples Health Cafe Editorial',
    excerpt:
      'Why exploring a book together gives partners shared language for ideas that can otherwise feel difficult to bring up.',
    isSample: true,
    content: [
      'Sometimes the hardest part of an important relationship conversation is knowing how to begin. A thoughtfully written book acts like a warm third voice at the table—offering language, perspective, and gentle questions.',
      'When couples read the same pages and share what stood out to each of them, conversations tend to feel less defensive and more collaborative.',
      'Even a single chapter discussed over tea can uncover appreciations, hopes, and small misunderstandings worth clearing up with kindness.',
    ],
  },
  {
    id: 'creating-restful-evening-rhythms',
    title: 'Creating Restful Evening Rhythms for Personal Wellbeing',
    category: 'Wellness',
    coverImage: article4Cover,
    publishedAt: 'Sample Article — Date Editable',
    readTime: '3 min read',
    author: 'Couples Health Cafe Editorial',
    excerpt:
      'Gentle lifestyle ideas for winding down thoughtfully—trading late-night scrolling for calm reflection and connection.',
    isSample: true,
    content: [
      'How a day closes shapes how tomorrow begins. Replacing the final half-hour of endless notifications with a warm drink, a few quiet pages, or a calm check-in can bring noticeable ease to an evening.',
      'Routines work best when they feel restorative rather than rigid. Start small—perhaps ten minutes of reading before sleep or a simple question shared with your partner about one moment worth appreciating from the day.',
      'Over time, these quiet rhythms become spaces of renewal you both look forward to.',
    ],
  },
];
