export type EventIconKey = 'church' | 'heart' | 'wine' | 'flower' | 'music' | 'sparkles';

export type EventEmblemKey = 'rings' | 'cross' | 'hearts';

export interface EventFollowUp {
  label: string;
  time?: string;
  venue: string;
  address: string;
  googleMapsDirectionsUrl: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  address?: string;
  googleMapsDirectionsUrl: string;
  /** Optional secondary location shown inside the same card (e.g., lunch or reception) */
  followUp?: EventFollowUp;
  /** Optional aesthetic love/marriage/cross symbol displayed cleanly in card footer */
  footerEmblem?: EventEmblemKey;
  description?: string;
  icon: EventIconKey;
  accentHex: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface PersonProfile {
  firstName: string;
  fullName: string;
}

export interface WeddingConfig {
  monogram: string;
  openingText: string;
  tagline: string;
  hashtag: string;
  /** ISO-8601 timestamp with timezone offset for accurate global countdown */
  weddingDateISO: string;
  displayDate: string;
  displayDay: string;
  city: string;
  /** Shown briefly inside the hero date & venue badge */
  heroVenueName: string;
  heroImage: string;
  couple: {
    bride: PersonProfile;
    groom: PersonProfile;
    scriptureQuote: string;
    scriptureReference: string;
  };
  countdown: {
    heading: string;
    subtitle: string;
    completedHeading: string;
    completedMessage: string;
  };
  /** Bride's side events displayed in the left column */
  brideEvents: WeddingEvent[];
  /** Groom's side events displayed in the right column */
  groomEvents: WeddingEvent[];
  /** Photo album images (no category filter tabs) */
  gallery: GalleryPhoto[];
  music: {
    title: string;
    artist: string;
    audioUrl: string;
    /** Start playback offset in seconds (e.g., 20 to skip intro) */
    startTimeSeconds?: number;
  };
  wishes: {
    heading: string;
    subtitle: string;
    /** Formspree endpoint URL, e.g. https://formspree.io/f/xxxxxxxx */
    endpoint?: string;
    /** Used for the one-tap Email App fallback button */
    primaryEmail: string;
    /** Optional second inbox copied on the Email App fallback */
    ccEmail?: string;
  };
  closing: {
    message: string;
    blessingLine: string;
    familiesSignature: string;
  };
}

/**
 * -------------------------------------------------------------------------
 * CENTRAL WEDDING CONFIGURATION
 * -------------------------------------------------------------------------
 * Edit names, dates, bride & groom side events, map links, images, and music.
 * All image files live in `public/images/` and audio in `public/audio/`.
 */
export const weddingConfig: WeddingConfig = {
  monogram: 'I & M',
  openingText: 'Together with our families',
  tagline:
    'In faith, hope, and love — we invite you to witness the beginning of our forever.',
  hashtag: '#IrineWedsMevin',
  weddingDateISO: '2027-05-16T15:00:00+05:30',
  displayDate: 'May 16, 2027',
  displayDay: 'Sunday',
  city: 'Thrissur, Kerala',
  heroVenueName: 'Mary Immaculate Church, Thrissur',
  heroImage: '/images/hero-couple.jpg',

  couple: {
    bride: {
      firstName: 'Irine',
      fullName: 'Irine Soshy',
    },
    groom: {
      firstName: 'Mevin',
      fullName: 'Mevin Raphy',
    },
    scriptureQuote:
      '“And now these three remain: faith, hope and love. But the greatest of these is love.”',
    scriptureReference: '1 Corinthians 13:13',
  },

  countdown: {
    heading: 'Counting Down to Our Vows',
    subtitle: 'Until we are united in Holy Matrimony before God and our loved ones',
    completedHeading: 'Blessed & Happily Married',
    completedMessage:
      'Thank you for being part of our sacred day and surrounding our marriage with your prayers, love, and blessings.',
  },

  brideEvents: [
    {
      id: 'betrothal',
      name: 'Betrothal',
      date: 'Wednesday, May 12, 2027',
      time: '11:30 AM',
      venue: 'St. Francis Xavier Forane Church, Velur',
      address: 'Velur, Thrissur, Kerala, India',
      googleMapsDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=St.+Francis+Xavier+Forane+Church+Velur+Thrissur+Kerala',
      followUp: {
        label: 'Lunch',
        venue: 'La Maria Castle Auditorium',
        address: 'Eranellur, Kerala, India',
        googleMapsDirectionsUrl:
          'https://www.google.com/maps/search/?api=1&query=La+Maria+Castle+Auditorium+Eranellur+Kerala+India',
      },
      description:
        'Join the Soshy family for the betrothal ceremony and prayers as Irine and Mevin begin their journey together.',
      icon: 'heart',
      accentHex: '#C89298',
    },
    {
      id: 'sangeet-night',
      name: 'Sangeet Night',
      date: 'Sunday, May 9, 2027',
      time: '6:00 PM',
      venue: 'Splash Bay',
      address: 'Eranellur, India',
      googleMapsDirectionsUrl: 'https://share.google/1Fhpxy3sSZ8ZoKyWe',
      footerEmblem: 'hearts',
      description:
        'An evening of joyful music, dance, laughter, and celebration with family and close friends.',
      icon: 'music',
      accentHex: '#C9A45C',
    },
  ],

  groomEvents: [
    {
      id: 'holy-matrimony',
      name: 'Wedding Ceremony',
      date: 'Sunday, May 16, 2027',
      time: '3:00 PM',
      venue: 'Mary Immaculate Church',
      address: 'Thrissur, Kerala, India',
      googleMapsDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=Mary+Immaculate+Church+Thrissur+Kerala',
      followUp: {
        label: 'Wedding Reception',
        time: '6:00 PM onwards',
        venue: 'Puzhayoram International Convention Center',
        address: 'Nadathara, Thrissur, Kerala, India',
        googleMapsDirectionsUrl:
          'https://www.google.com/maps/search/?api=1&query=Puzhayoram+International+Convention+Center+Nadathara+Thrissur',
      },
      description:
        'We joyfully invite you to witness Irine and Mevin exchange their sacred wedding vows, rings, and receive God’s blessing.',
      icon: 'church',
      accentHex: '#5A1A26',
    },
    {
      id: 'madhuramveppu',
      name: 'Madhuramveppu Ceremony',
      date: 'Saturday, May 15, 2027',
      time: '6:00 PM',
      venue: 'Smart Residency',
      address:
        'N.H Byepass Road, Marathakkara P.O, Thrissur Ollur, Byepass, Marathakkara',
      googleMapsDirectionsUrl: 'https://share.google/oK5CZvX7wmXwLBnAl',
      footerEmblem: 'cross',
      description:
        'Join us for a warm traditional evening filled with blessings, sweetness, prayers, and fellowship.',
      icon: 'flower',
      accentHex: '#762535',
    },
  ],

  gallery: [
    {
      id: 'album-01',
      src: '/images/album-01.jpg',
      alt: 'Irine and Mevin smiling at each other beside a brick castle tower',
    },
    {
      id: 'album-02',
      src: '/images/album-02.jpg',
      alt: 'Irine and Mevin leaning by an autumn tree laughing at each other',
    },
    {
      id: 'album-03',
      src: '/images/album-03.jpg',
      alt: 'Irine and Mevin sitting on a fallen autumn log looking lovingly at each other',
    },
    {
      id: 'album-04',
      src: '/images/album-04.jpg',
      alt: 'Irine and Mevin dancing joyfully in front of a Ferris wheel',
    },
  ],

  music: {
    title: 'A Thousand Years',
    artist: 'Wedding Theme',
    audioUrl: '/audio/a-thousand-years.mp3',
    startTimeSeconds: 20,
  },

  wishes: {
    heading: 'Send Your Wishes',
    subtitle:
      'Leave a prayer, blessing, or note for Irine & Mevin — it will be sent straight to their inbox.',
    endpoint: 'https://formspree.io/f/meaknpen',
    primaryEmail: 'irinesoshy2002@gmail.com',
    ccEmail: 'mevinraphy@gmail.com',
  },

  closing: {
    message: 'We would be delighted to have you celebrate our special day with us.',
    blessingLine: 'May God bless our union with love, grace, and joy',
    familiesSignature: 'The Soshy & Raphy Families',
  },
};
