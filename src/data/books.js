const book1Cover = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80';
const book2Cover = 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80';
const book3Cover = 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80';
const book4Cover = 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80';
const book5Cover = 'https://images.unsplash.com/photo-1473755504818-b72b6dfdc226?auto=format&fit=crop&w=800&q=80';
const book6Cover = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80';

/**
 * Centralized Books Catalog for Couples Health Cafe.
 *
 * IMPORTANT FOR BRAND OWNER:
 * - Add, edit, or remove books in this file (or via Admin > Books for demo overrides).
 * - `priceNgn` is used for display/demo checkout; wire real amounts in your payment init.
 * - `downloadUrl` should be set only after server-verified payment in production.
 */

export const BOOK_CATEGORIES = [
  'All',
  'Couples',
  'Women',
  'Relationships',
  'Personal Development',
  'Wellness',
];

export const books = [
  {
    id: 'conversations-over-warm-cups',
    title: 'Conversations Over Warm Cups',
    author: 'Couples Health Cafe Editorial (Author Name Pending)',
    coverImage: book1Cover,
    category: 'Couples',
    shortDescription:
      'Sample edition: Reflective reading prompts and thoughtful themes crafted to help couples slow down and communicate with greater warmth.',
    fullDescription:
      'This sample catalog entry represents a flagship Couples Health Cafe title centered on unhurried, intentional dialogue between partners. Structured into short, approachable chapters, it invites couples to set aside quiet time together—whether over morning coffee or an evening check-in—to explore expectations, appreciation, and everyday understanding.',
    whatToExpect: [
      'Accessible reflection chapters designed for shared reading',
      'Open-ended conversation prompts for calm, constructive dialogue',
      'Practical rhythms for staying attentive during busy seasons',
    ],
    intendedFor:
      'Couples seeking thoughtful, structured reading prompts to deepen everyday communication and mutual understanding.',
    previewUrl: '',
    sellerUrl: '',
    priceNgn: 7500,
    downloadUrl: '',
    featured: true,
    isSampleEntry: true,
  },
  {
    id: 'quiet-strength-for-women',
    title: 'Quiet Strength & Everyday Clarity',
    author: 'Couples Health Cafe Editorial (Author Name Pending)',
    coverImage: book2Cover,
    category: 'Women',
    shortDescription:
      'Sample edition: An encouraging guide for women navigating personal growth, healthy boundaries, and grounded self-confidence.',
    fullDescription:
      'This sample catalog entry highlights Couples Health Cafe’s commitment to women’s educational reading. Written with warmth and clarity, it explores how women can cultivate steadiness, honor their values, and approach personal transitions with grace and self-awareness.',
    whatToExpect: [
      'Reflective essays on personal identity and inner steadiness',
      'Guided journaling questions at the close of each section',
      'Encouraging perspectives on boundaries, rest, and purpose',
    ],
    intendedFor:
      'Women looking for thoughtful, uplifting personal-development reading grounded in everyday realities.',
    previewUrl: '',
    sellerUrl: '',
    priceNgn: 6900,
    downloadUrl: '',
    featured: true,
    isSampleEntry: true,
  },
  {
    id: 'building-trust-season-by-season',
    title: 'Building Trust Season by Season',
    author: 'Couples Health Cafe Editorial (Author Name Pending)',
    coverImage: book3Cover,
    category: 'Relationships',
    shortDescription:
      'Sample edition: Educational insights on patience, reliability, and emotional safety across changing chapters of relationship life.',
    fullDescription:
      'This sample catalog entry illustrates a relationship-focused title exploring how small daily choices shape long-term trust. Designed for thoughtful reading at any pace, it focuses on listening habits, repairing misunderstandings respectfully, and growing in empathy.',
    whatToExpect: [
      'Clear breakdowns of everyday habits that nurture relational trust',
      'Thoughtful scenarios and reflection takeaways',
      'Discussion-friendly structure suitable for individual or shared reading',
    ],
    intendedFor:
      'Partners and individuals interested in practical, encouraging relationship education.',
    previewUrl: '',
    sellerUrl: '',
    priceNgn: 8200,
    downloadUrl: '',
    featured: true,
    isSampleEntry: true,
  },
  {
    id: 'gentle-habits-intentional-living',
    title: 'Gentle Habits for Intentional Living',
    author: 'Couples Health Cafe Editorial (Author Name Pending)',
    coverImage: book4Cover,
    category: 'Personal Development',
    shortDescription:
      'Sample edition: A readable workbook-style guide on pacing life thoughtfully, setting realistic goals, and nurturing personal growth.',
    fullDescription:
      'This sample entry represents a personal-development publication focused on sustainable daily rhythms. Rather than promoting rigid perfectionism, it encourages readers to reflect on what genuinely matters and build calm, consistent routines.',
    whatToExpect: [
      'Step-by-step reflection exercises for personal clarity',
      'Simple habit frameworks adaptable to busy schedules',
      'Encouraging prompts for reviewing progress without burnout',
    ],
    intendedFor:
      'Women and couples seeking grounded personal-development habits they can sustain over time.',
    previewUrl: '',
    sellerUrl: '',
    priceNgn: 6500,
    downloadUrl: '',
    featured: false,
    isSampleEntry: true,
  },
  {
    id: 'calm-rhythms-shared-wellbeing',
    title: 'Calm Rhythms & Shared Wellbeing',
    author: 'Couples Health Cafe Editorial (Author Name Pending)',
    coverImage: book5Cover,
    category: 'Wellness',
    shortDescription:
      'Sample edition: Lifestyle reflections on rest, emotional balance, and creating a peaceful home atmosphere together.',
    fullDescription:
      'This sample catalog entry explores the intersection of everyday wellness and supportive relationships. Presented strictly as educational lifestyle reading, it offers reflective ideas on rest, supportive routines, and caring for one another in demanding seasons.',
    whatToExpect: [
      'Lifestyle reflections on creating restful daily routines',
      'Ideas for mutual encouragement during high-stress periods',
      'Gentle reading cadence suited for evening reflection',
    ],
    intendedFor:
      'Couples and women interested in holistic lifestyle reflection and calmer daily rhythms.',
    previewUrl: '',
    sellerUrl: '',
    priceNgn: 7200,
    downloadUrl: '',
    featured: false,
    isSampleEntry: true,
  },
  {
    id: 'listening-with-the-heart',
    title: 'Listening With Intention',
    author: 'Couples Health Cafe Editorial (Author Name Pending)',
    coverImage: book6Cover,
    category: 'Couples',
    shortDescription:
      'Sample edition: A practical companion on active listening, curiosity, and staying connected through differing perspectives.',
    fullDescription:
      'This sample catalog entry focuses on one of the most foundational skills in any meaningful partnership: attentive listening. Readers explore common listening roadblocks and learn simple ways to invite honesty and appreciation into everyday conversations.',
    whatToExpect: [
      'Clear reflections on common communication misunderstandings',
      'Practical listening prompts partners can try together',
      'Concise summaries at the end of every chapter',
    ],
    intendedFor:
      'Couples who want a focused, readable resource on deeper listening and mutual respect.',
    previewUrl: '',
    sellerUrl: '',
    priceNgn: 6800,
    downloadUrl: '',
    featured: false,
    isSampleEntry: true,
  },
];
