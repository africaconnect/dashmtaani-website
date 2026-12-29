/**
 * Central configuration for DashMtaani launch links and brand assets.
 * Update the store and app URLs here once the mobile apps are published.
 */
export const SITE_CONFIG = {
  brandName: 'DashMtaani',
  tagline: 'Get things done. Right around your corner.',
  subTagline: 'Local errands. Delivered.',
  region: 'Nairobi, Kenya',
  launchStatus: 'Launching Soon',

  // Leave empty ("") until launch so buttons open the pre-launch notification dialog.
  // Paste your live URLs here when ready (e.g. "https://play.google.com/store/apps/details?id=...").
  playStoreUrl: '',
  appStoreUrl: '',
  customerAppUrl: '',
  runnerPortalUrl: '',

  // Contact placeholders — update with your active business channels before public launch.
  supportEmail: 'theeremalogistics@gmail.com',
  partnershipsEmail: 'theeremalogistics@gmail.com',
  formSubmissionEndpoint: 'https://formsubmit.co/ajax/theeremalogistics@gmail.com',
  supportPhone: '+254 741 485 512',
  supportPhoneHref: 'tel:+254741485512',
  officeLocation: 'Bazaar, 3rd Floor, Nairobi, Kenya',

  // Working business parameters
  maxErrandDistanceKm: 5,
  runnerCommissionPercent: 15,
  acceptanceWindowSeconds: 30,
  dispatchMaxAttempts: 3,

  // Exact attached DashMtaani brand & walkthrough image assets
  assets: {
    logoWordmarkDark: '/assets/aistudio/image_991d81f7_493e3995.jpg',
    logoIconDark: '/assets/aistudio/image_e088f151_50ba69ac.jpg',
    logoIconLight: '/assets/aistudio/image_39f96183_66e1923e.jpg',
    step1Home: '/assets/aistudio/image_a95b2d79_104215cf.jpg',
    step2SelectRoute: '/assets/aistudio/image_f8c44263_e1caa7e0.jpg',
    step3PriceConfirm: '/assets/aistudio/image_3fbe0c71_7e49ad20.jpg',
    step4FindingRunner: '/assets/aistudio/image_98ba1ee5_fb519263.jpg',
  },
} as const;

export type PageRoute =
  | 'home'
  | 'how-it-works'
  | 'pricing'
  | 'runners'
  | 'faqs'
  | 'about'
  | 'contact'
  | 'legal';

export type LegalTab = 'terms' | 'privacy' | 'runner-terms' | 'cancellation';
