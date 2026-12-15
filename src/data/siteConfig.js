/**
 * Centralized editable brand, copy, contact, and integration configuration
 * for Couples Health Cafe.
 *
 * Update values here to customize site text, contact channels, social URLs,
 * verified metrics, and backend form endpoints without editing UI components.
 */

export const siteConfig = {
  brand: {
    name: 'Couples Health Cafe',
    shortName: 'Couples Health Cafe',
    tagline: 'Books & Educational Resources for Couples and Women',
    siteUrl: 'https://coupleshealthcafe.com',
    copyrightHolder: 'Couples Health Cafe',
  },

  // Set your real contact details and social URLs when ready.
  // Empty strings are safely rendered as "To be supplied" states rather than fake links.
  contact: {
    email: '',
    whatsappUrl: '',
    whatsappDisplay: '',
    locationNote: 'Digital Publishing & Educational Brand',
    responseNote: 'Contact details and direct messaging channels will appear here once finalized.',
    socialLinks: [
      { id: 'instagram', label: 'Instagram', url: '' },
      { id: 'facebook', label: 'Facebook', url: '' },
      { id: 'youtube', label: 'YouTube', url: '' },
      { id: 'linkedin', label: 'LinkedIn', url: '' },
    ],
  },

  // Connect real form/email services before deployment (e.g. Formspree, ConvertKit, Mailchimp, or custom API).
  // While empty, forms validate input and show an honest preview-mode configuration notice.
  integrations: {
    newsletterEndpoint: '',
    contactEndpoint: '',
  },

  hero: {
    eyebrow: '',
    headline: 'Thoughtful Books for Deeper Connection & Women’s Growth',
    subheadline:
      'Couples Health Cafe is a dedicated book-writing and educational brand crafting warm, practical reading experiences that empower couples and women to reflect, learn, and grow together.',
    primaryCta: 'Explore Our Books',
    secondaryCta: 'Discover Our Story',
    floatingHighlights: [
      {
        title: 'Written for Couples & Women',
        detail: 'Curated reading & reflection guides',
      },
      {
        title: 'Thoughtful Publisher Picks',
        detail: 'Downloadable editions per title',
      },
    ],
  },

  brandIntro: {
    eyebrow: 'About Couples Health Cafe',
    title: 'A Welcoming Space Where Meaningful Reading Meets Everyday Connection',
    paragraphs: [
      'Couples Health Cafe exists to publish accessible, thoughtfully written books and educational guides centered on the lived experiences of couples and women.',
      'Rather than overwhelming readers with abstract jargon, our publications focus on clear reflection, everyday conversations, and intentional personal growth—presented with warmth, dignity, and editorial care.',
      'Whether you are exploring resources as a couple or investing in your own journey as a woman, every title in our collection is crafted to invite honest dialogue and steady learning.',
    ],
    ctaLabel: 'Learn More About Us',
    editableNotice:
      'Brand story copy is editable in src/data/siteConfig.js so the brand owner can insert approved history and founder notes.',
  },

  missionVisionValues: {
    eyebrow: 'Our Foundation',
    title: 'Mission, Vision & Guiding Values',
    subtitle:
      'Core brand statements structured for straightforward updating as final approved wording is confirmed.',
    cards: [
      {
        id: 'mission',
        title: 'Our Mission',
        description:
          'To write and share clear, encouraging books and educational resources that support couples and women in building stronger understanding, mutual respect, and personal growth.',
        accent: 'plum',
      },
      {
        id: 'vision',
        title: 'Our Vision',
        description:
          'To become a trusted international publishing voice where couples and women discover thoughtful reading tools that enrich relationships and everyday wellbeing.',
        accent: 'pink',
      },
      {
        id: 'values',
        title: 'Our Values',
        description:
          'Warmth, clarity, honesty, continuous learning, and deep respect for the dignity and growth of every reader.',
        accent: 'blush',
      },
    ],
  },

  whatWeDo: {
    eyebrow: 'What We Do',
    title: 'Educational Publishing Crafted Around Real Conversations',
    subtitle:
      'Our work centers on writing, publishing, and curating accessible educational materials for couples and women.',
    scopeNote:
      'Couples Health Cafe provides books and educational reading content—not medical treatment, clinical counselling, or therapy.',
    items: [
      {
        id: 'couples-education',
        icon: 'HeartHandshake',
        title: 'Couples-Focused Educational Content',
        description:
          'Structured reading guides and written reflections designed to spark thoughtful conversations, shared understanding, and intentional partnership habits.',
      },
      {
        id: 'womens-education',
        icon: 'Sparkles',
        title: 'Women’s-Focused Educational Content',
        description:
          'Empowering written resources dedicated to clarity, self-awareness, emotional confidence, and personal flourishing across different seasons of life.',
      },
      {
        id: 'book-publishing',
        icon: 'BookOpen',
        title: 'Book Writing & Publishing',
        description:
          'Original books authored and curated by Couples Health Cafe, showcased with clear descriptions, previews, and in-platform download checkout once enabled.',
      },
      {
        id: 'personal-development',
        icon: 'Compass',
        title: 'Relationship & Personal-Development Resources',
        description:
          'Accessible articles, reading prompts, and companion insights that encourage steady personal reflection alongside our published books.',
      },
      {
        id: 'reader-guides',
        icon: 'Library',
        title: 'Curated Reading Companions',
        description:
          'Expandable educational materials and topic pathways that help readers choose the right book for their current season or shared goals.',
      },
    ],
  },

  whyChooseUs: {
    eyebrow: 'Why Couples Health Cafe',
    title: 'Designed for Readers Who Value Depth, Warmth & Clarity',
    subtitle:
      'Every book and article is shaped around thoughtful education rather than fleeting trends.',
    propositions: [
      {
        id: 'educational-approach',
        icon: 'GraduationCap',
        title: 'Grounded Educational Approach',
        description:
          'Content written to inform, encourage reflection, and support practical everyday conversations without overstated claims.',
      },
      {
        id: 'thoughtful-content',
        icon: 'Feather',
        title: 'Thoughtful Editorial Craft',
        description:
          'Structured, readable chapters and guides organized with care so readers can revisit key ideas with ease.',
      },
      {
        id: 'dedicated-focus',
        icon: 'Users',
        title: 'Dedicated to Couples & Women',
        description:
          'Every publication speaks directly to the real questions, transitions, and aspirations of couples and women.',
      },
      {
        id: 'accessible-resources',
        icon: 'BookMarked',
        title: 'Accessible Reading Resources',
        description:
          'Clear book previews, topic filtering, and complimentary articles make finding the right title effortless.',
      },
      {
        id: 'meaningful-learning',
        icon: 'Sun',
        title: 'Commitment to Meaningful Learning',
        description:
          'Built for long-term reflection—books meant to be read together, highlighted, and returned to over time.',
      },
    ],
  },

  philosophy: {
    eyebrow: 'Brand Philosophy',
    statement: 'When couples and women have language for what matters, everyday life grows richer.',
    supportingText:
      'Couples Health Cafe believes in the quiet power of a well-written page. Good books create unhurried moments—a warm cup, an open chapter, and the space to listen more closely to ourselves and the people we love.',
    // Add verified metrics here ONLY when confirmed by the brand owner, e.g.:
    // { label: 'Published Titles', value: '6' }
    verifiedStats: [],
  },

  finalCta: {
    headline: 'Discover Knowledge. Build Connection. Grow Together.',
    subtext:
      'Browse the Couples Health Cafe collection to read detailed book overviews and visit official seller pages for the titles that speak to your season.',
    buttonLabel: 'Explore Our Books',
  },

  aboutPage: {
    eyebrow: 'Our Story & Purpose',
    title: 'About Couples Health Cafe',
    subtitle:
      'An educational and book-writing brand devoted to nurturing thoughtful conversation, personal growth, and intentional connection for couples and women.',
    storyHeading: 'Why Couples Health Cafe Exists',
    storyParagraphs: [
      'Couples Health Cafe brings together the warmth of an inviting conversation space and the lasting depth of curated educational publishing.',
      'Our focus is simple: create books and written resources that feel approachable yet substantive—helping couples communicate with greater patience and helping women cultivate clarity, confidence, and personal wellbeing.',
      'Note for brand owner: This brand story section is centralized in src/data/siteConfig.js and ready for your confirmed origin story, author biography, and publishing milestones.',
    ],
    whoWeServe: [
      {
        title: 'Couples Seeking Intentional Growth',
        description:
          'Partners at any stage—newly committed, married, or navigating change—who want thoughtful reading prompts to strengthen connection.',
      },
      {
        title: 'Women Investing in Themselves',
        description:
          'Women looking for grounded, encouraging books and educational articles focused on personal development, clarity, and holistic wellbeing.',
      },
      {
        title: 'Thoughtful Gift Givers & Book Clubs',
        description:
          'Readers searching for meaningful, well-crafted books to share with friends, spouses, or small reading circles.',
      },
    ],
    approachPoints: [
      {
        title: 'Clear, Everyday Language',
        description:
          'Books written to be genuinely read, discussed, and applied in daily life—free from unnecessary complexity.',
      },
      {
        title: 'Transparent Book Discovery',
        description:
          'Every title includes its own overview, target audience notes, and dedicated external seller link once supplied.',
      },
      {
        title: 'Educational Integrity',
        description:
          'We position our publications accurately as educational and reflective reading resources rather than clinical or therapeutic services.',
      },
    ],
  },
};
