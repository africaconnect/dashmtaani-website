import { SITE_CONFIG } from '../config/site';

export interface ErrandStep {
  id: number;
  label: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  callouts: {
    marker: string;
    heading: string;
    detail: string;
  }[];
}

export const REQUEST_STEPS: ErrandStep[] = [
  {
    id: 1,
    label: 'Step 1',
    title: 'Open DashMtaani and start a new errand',
    summary:
      'From the home screen, see your active and completed errands at a glance and tap "Post a new errand" to begin a request in seconds.',
    image: SITE_CONFIG.assets.step1Home,
    imageAlt:
      'DashMtaani app Step 1 home screen showing greeting, Post a new errand button, active counts, and recent errands',
    callouts: [
      {
        marker: '1',
        heading: 'Post a new errand',
        detail:
          'Tap the green button on your home dashboard to open the guided errand request screen.',
      },
      {
        marker: 'Tip',
        heading: 'Track everything in one place',
        detail:
          'Your Active, Completed, and Total counters plus Recent Errands keep every delivery organized.',
      },
    ],
  },
  {
    id: 2,
    label: 'Step 2',
    title: 'Choose errand type, pickup, and drop-off',
    summary:
      'Select what needs to be done and enter both locations inside Nairobi. DashMtaani maps the actual walking route between the two points.',
    image: SITE_CONFIG.assets.step2SelectRoute,
    imageAlt:
      'DashMtaani app Step 2 screen selecting Document Delivery and entering pickup and drop-off locations',
    callouts: [
      {
        marker: '2A',
        heading: 'Pick what we are moving',
        detail:
          'Choose from Document Delivery, Package Delivery, Personal Errand, Shopping Assistance, or Product Pickup.',
      },
      {
        marker: '2B',
        heading: 'Enter pickup location',
        detail:
          'Search a street, building, or landmark (for example, Bazaar Plaza, Moi Avenue) or use your current location.',
      },
      {
        marker: '2C',
        heading: 'Enter drop-off location',
        detail:
          'Specify the destination clearly so the platform calculates the exact walking route distance.',
      },
    ],
  },
  {
    id: 3,
    label: 'Step 3',
    title: 'Review your locked walking-distance price',
    summary:
      'Before you confirm anything, DashMtaani displays the walking distance, estimated time on foot, and exact delivery charge locked for your errand.',
    image: SITE_CONFIG.assets.step3PriceConfirm,
    imageAlt:
      'DashMtaani app Step 3 screen showing 0.64 km walking distance, 9 min on foot, KES 100 delivery charge, optional details, and Post errand button',
    callouts: [
      {
        marker: '3A',
        heading: 'Upfront distance & fare',
        detail:
          'See walking km, estimated on-foot duration, and your locked KES charge based on distance bands.',
      },
      {
        marker: '3B',
        heading: 'Add optional instructions',
        detail:
          'Share contact names, floor numbers, pickup references, or handling notes for the assigned runner.',
      },
      {
        marker: '3C',
        heading: 'Confirm and post',
        detail:
          'Tap "Post errand" to send your request straight into automatic runner matching at your locked upfront KES fare.',
      },
    ],
  },
  {
    id: 4,
    label: 'Step 4',
    title: 'Automatic runner dispatch and live progress',
    summary:
      'DashMtaani automatically sends your errand to a nearby, verified, available runner. If none is free right away, you can retry dispatch with one tap.',
    image: SITE_CONFIG.assets.step4FindingRunner,
    imageAlt:
      'DashMtaani app Step 4 screen showing Document Delivery summary, Google Maps links, and Finding a runner dispatch progress bar',
    callouts: [
      {
        marker: '4',
        heading: 'Finding an eligible runner',
        detail:
          'The platform offers the errand to an available runner nearby with a ~30-second window, cascading up to 3 automatic attempts.',
      },
      {
        marker: 'Maps',
        heading: 'Verified pickup and drop-off',
        detail:
          'Both locations stay visible with direct map links so you and the runner stay aligned throughout the task.',
      },
    ],
  },
];

export interface PricingBand {
  id: string;
  range: string;
  minKm: number;
  maxKm: number;
  chargeKes: number;
  status: 'working' | 'indicative';
  note: string;
}

export const PRICING_BANDS: PricingBand[] = [
  {
    id: 'band-1',
    range: '0 – 1 km',
    minKm: 0,
    maxKm: 1.0,
    chargeKes: 100,
    status: 'working',
    note: 'Current working band · Short neighbourhood hop',
  },
  {
    id: 'band-2',
    range: 'Above 1 – 1.5 km',
    minKm: 1.01,
    maxKm: 1.5,
    chargeKes: 150,
    status: 'working',
    note: 'Current working band · Cross-block errand',
  },
  {
    id: 'band-3',
    range: 'Above 1.5 – 2 km',
    minKm: 1.51,
    maxKm: 2.0,
    chargeKes: 200,
    status: 'working',
    note: 'Current working band · Local commercial corridor',
  },
  {
    id: 'band-4',
    range: 'Above 2 – 2.5 km',
    minKm: 2.01,
    maxKm: 2.5,
    chargeKes: 230,
    status: 'working',
    note: 'Current working band · Extended walking errand',
  },
];

export function estimateWalkingCharge(distanceKm: number): {
  chargeKes: number;
  bandLabel: string;
  isWorkingBand: boolean;
  estWalkMinutes: number;
  runnerKeepsKes: number;
  platformCommissionKes: number;
} {
  // Average urban walking pace ~4.3 km/h (~14 min/km)
  const estWalkMinutes = Math.max(4, Math.round(distanceKm * 14));

  let chargeKes = 100;
  let bandLabel = '0 – 1 km';
  let isWorkingBand = true;

  if (distanceKm <= 1.0) {
    chargeKes = 100;
    bandLabel = '0 – 1 km';
  } else if (distanceKm <= 1.5) {
    chargeKes = 150;
    bandLabel = 'Above 1 – 1.5 km';
  } else if (distanceKm <= 2.0) {
    chargeKes = 200;
    bandLabel = 'Above 1.5 – 2 km';
  } else if (distanceKm <= 2.5) {
    chargeKes = 230;
    bandLabel = 'Above 2 – 2.5 km';
  } else {
    // Clearly flagged indicative pre-launch extension between 2.5 km and 5 km max.
    isWorkingBand = false;
    const extraHalfKmSteps = Math.ceil((distanceKm - 2.5) / 0.5);
    chargeKes = 230 + extraHalfKmSteps * 40;
    const upper = Math.min(5, 2.5 + extraHalfKmSteps * 0.5);
    const lower = upper - 0.5;
    bandLabel = `Above ${lower.toFixed(1)} – ${upper.toFixed(1)} km`;
  }

  const platformCommissionKes = Math.round(
    chargeKes * (SITE_CONFIG.runnerCommissionPercent / 100)
  );
  const runnerKeepsKes = chargeKes - platformCommissionKes;

  return {
    chargeKes,
    bandLabel,
    isWorkingBand,
    estWalkMinutes,
    runnerKeepsKes,
    platformCommissionKes,
  };
}

export interface ErrandType {
  id: string;
  title: string;
  audience: string;
  description: string;
  example: string;
}

export const ERRAND_TYPES: ErrandType[] = [
  {
    id: 'documents',
    title: 'Document Delivery',
    audience: 'Offices & professionals',
    description:
      'Move signed contracts, invoices, tender folders, or legal papers between nearby offices without stepping away from your desk.',
    example: 'Bazaar Plaza to Ambassadeur Hotel · 0.64 km walking',
  },
  {
    id: 'shopping',
    title: 'Shopping Assistance',
    audience: 'Busy households & individuals',
    description:
      'Have a nearby runner pick up everyday items, pharmacy essentials, or prepaid local shop purchases on your behalf.',
    example: 'Local supermarket or chemist pickup right around your estate',
  },
  {
    id: 'packages',
    title: 'Package & Parcel Delivery',
    audience: 'Small businesses & sellers',
    description:
      'Send small orders, customer pickups, and everyday parcels locally with verified pickup and drop-off records.',
    example: 'Shop counter to nearby customer office or stage pickup point',
  },
  {
    id: 'product-pickup',
    title: 'Product Pickup',
    audience: 'Online sellers & shoppers',
    description:
      'Collect a pre-paid order, hardware part, print job, or clothing item from a vendor and bring it straight to you.',
    example: 'Print shop or electronics supplier to your workspace',
  },
  {
    id: 'personal',
    title: 'Personal Errands',
    audience: 'Everyday consumers',
    description:
      'Recover forgotten keys, lunch boxes, chargers, or chargers left at a friend’s place without making a double trip.',
    example: 'Forgotten item handoff between home and nearby office',
  },
  {
    id: 'business',
    title: 'Small Business Support',
    audience: 'Shops & entrepreneurs',
    description:
      'Handle quick back-and-forth movement of stock samples, receipts, and local customer orders across your neighbourhood.',
    example: 'Moving small orders within a 5 km local walking radius',
  },
];

export interface ExampleRoute {
  id: string;
  label: string;
  pickup: string;
  dropoff: string;
  distanceKm: number;
  category: string;
}

export const SAMPLE_ROUTES: ExampleRoute[] = [
  {
    id: 'cbd-short',
    label: 'CBD Document Hop',
    pickup: 'Bazaar Plaza, Moi Avenue',
    dropoff: 'Ambassadeur Hotel, Moi Avenue',
    distanceKm: 0.64,
    category: 'Document Delivery',
  },
  {
    id: 'cbd-mid',
    label: 'Market to Office',
    pickup: 'Kimathi Street',
    dropoff: 'Upper Hill (Lower Edge)',
    distanceKm: 1.4,
    category: 'Product Pickup',
  },
  {
    id: 'westlands',
    label: 'Westlands Local Run',
    pickup: 'Sarit Centre Area',
    dropoff: 'Mpaka Road Plaza',
    distanceKm: 1.9,
    category: 'Package Delivery',
  },
  {
    id: 'kilimani',
    label: 'Estate Shop Pickup',
    pickup: 'Yaya Centre Area',
    dropoff: 'Argwings Kodhek Rd',
    distanceKm: 2.35,
    category: 'Shopping Assistance',
  },
];

export type FaqCategory = 'Customers' | 'Pricing & Payments' | 'Runners' | 'Safety & Support';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is',
    category: 'Customers',
    question: 'What kind of errands can I request on DashMtaani?',
    answer:
      'You can request hyperlocal tasks such as document delivery, small package drop-offs, shopping assistance, prepaid product pickups, forgotten items, and simple personal or small-business errands within a practical walking distance (intended maximum 5 km).',
  },
  {
    id: 'auto-matching',
    category: 'Customers',
    question: 'How am I matched with a runner for my errand?',
    answer:
      'Your price is calculated upfront in KES from the walking route distance between pickup and drop-off (up to 5 km), and DashMtaani automatically matches your request with an eligible, verified runner nearby.',
  },
  {
    id: 'no-runner',
    category: 'Customers',
    question: 'What happens if no runner accepts my errand right away?',
    answer:
      'The platform offers the errand automatically across up to three attempts, giving each eligible runner roughly 30 seconds to respond. If no runner is currently available, the app shows a clear status and lets you tap "Retry dispatch" or cancel your request.',
  },
  {
    id: 'availability',
    category: 'Customers',
    question: 'Where is DashMtaani launching first?',
    answer:
      'DashMtaani is being prepared for launch in Nairobi, Kenya, with a long-term vision to expand gradually into additional Kenyan towns as the runner network grows. Exact live coverage zones will be announced at launch.',
  },
  {
    id: 'pricing-calc',
    category: 'Pricing & Payments',
    question: 'How is the delivery charge calculated?',
    answer:
      'Charges are based on walking distance bands rather than flat fees or arbitrary neighbourhood zones. You see the distance, estimated on-foot duration, and locked KES charge before confirming. Current working bands cover 0–1 km (KES 100), above 1–1.5 km (KES 150), above 1.5–2 km (KES 200), and above 2–2.5 km (KES 230). Complete public tariffs for up to 5 km will be confirmed before launch.',
  },
  {
    id: 'final-tariff',
    category: 'Pricing & Payments',
    question: 'Are the prices shown on this website final?',
    answer:
      'The published 0–2.5 km figures reflect DashMtaani’s current working pricing design. Estimates above 2.5 km in the calculator are indicative pre-launch illustrations only. Final confirmed rates will always appear inside the app before you place any errand.',
  },
  {
    id: 'cancellation',
    category: 'Pricing & Payments',
    question: 'Can I cancel an errand after posting it?',
    answer:
      'Yes, you can cancel an errand from the app while it is still finding a runner. Cancellation conditions once a runner has accepted or arrived at pickup will be clearly stated in the final Cancellation Policy before launch.',
  },
  {
    id: 'runner-apply',
    category: 'Runners',
    question: 'How do I become a verified DashMtaani runner?',
    answer:
      'Register as a runner via the app or our pre-launch signup form, submit your profile details, preferred transport mode, and required verification documents. Once the DashMtaani team reviews and approves your account, you can go online whenever you are available.',
  },
  {
    id: 'runner-earn',
    category: 'Runners',
    question: 'How much do runners keep from each errand?',
    answer:
      'Keep 85% of every delivery fee—earn directly from customers and settle your 15% platform fee easily via M-PESA within flexible platform balance thresholds.',
  },
  {
    id: 'settlement-limit',
    category: 'Runners',
    question: 'How do I keep my runner account active and receiving offers?',
    answer:
      'Simply settle your 15% platform fee via M-PESA whenever your balance approaches the configured threshold. As soon as you clear it, your account continues receiving new nearby errand offers seamlessly.',
  },
  {
    id: 'runner-window',
    category: 'Runners',
    question: 'How long do I have to accept an incoming errand offer?',
    answer:
      'When an errand is automatically dispatched to you, you have approximately 30 seconds to accept or decline. If it is not accepted within that window, the platform automatically reassigns the offer to the next eligible available runner.',
  },
  {
    id: 'verification',
    category: 'Safety & Support',
    question: 'How does DashMtaani build trust and accountability?',
    answer:
      'Every active runner goes through onboarding review and account approval before receiving errands. Each errand also follows structured pickup and delivery verification steps inside the app, maintaining a digital transaction record for both sides.',
  },
  {
    id: 'missing-items',
    category: 'Safety & Support',
    question: 'What if an item is missing, delayed, or there is a dispute?',
    answer:
      'Because every errand carries digital timestamps, location references, and confirmation steps, the DashMtaani operations team can review the full record and assist customers and runners with disputes through our support channels.',
  },
  {
    id: 'download-app',
    category: 'Safety & Support',
    question: 'When will the DashMtaani app be on Google Play and the App Store?',
    answer:
      'DashMtaani is currently preparing for public launch. The Google Play and Apple App Store buttons on this website will link directly to the live listings as soon as the app goes live. You can leave your email or phone number on any download button to get notified first.',
  },
];

export const LEGAL_SECTIONS = {
  terms: {
    title: 'Terms of Service (Pre-Launch Summary)',
    updated: 'Draft summary · Finalized prior to public launch',
    paragraphs: [
      'DashMtaani operates as a technology platform connecting customers who request local errands with independent, verified runners. DashMtaani does not employ runners as traditional full-time courier staff, nor does it act as a passenger transport or restaurant-only food delivery service.',
      'Customers are responsible for providing accurate pickup and drop-off addresses, truthful descriptions of items being moved, and lawful errand instructions. Prohibited, illegal, hazardous, or restricted items are strictly forbidden on the platform.',
      'Delivery charges are calculated using walking route distance bands displayed before confirmation. By submitting an errand request, you agree to pay the stated charge upon the terms presented inside the app.',
      'Complete legally reviewed Terms of Service will be published here prior to opening DashMtaani to the public in Kenya.',
    ],
  },
  privacy: {
    title: 'Privacy Policy (Pre-Launch Summary)',
    updated: 'Draft summary · Aligned with Kenya Data Protection Act principles',
    paragraphs: [
      'DashMtaani collects only the information needed to deliver errands safely, verify runner accounts, process settlements, and provide customer support — including names, contact details, pickup and drop-off locations, and errand transaction records.',
      'Location data entered during an errand request is used to calculate walking distance, dispatch an eligible nearby runner, and confirm pickup and delivery.',
      'We do not sell personal customer or runner information to third-party advertisers. Information shared with a matched runner is limited to what is necessary to complete the assigned errand.',
      'If you leave an email or phone number on this pre-launch website to receive app launch alerts or runner onboarding updates, it will be stored for preview purposes in your browser until live launch registration opens.',
    ],
  },
  'runner-terms': {
    title: 'Runner Terms & Settlement Overview',
    updated: 'Draft summary · Subject to final onboarding agreement',
    paragraphs: [
      'Independent runners register through DashMtaani and must complete profile submission and verification document review before receiving errand offers.',
      'Approved runners choose when to go online and accept or decline automatically dispatched errands within the approximate 30-second offer window. Earnings depend on completed errands and actual demand; DashMtaani does not guarantee minimum hours or income.',
      'Runners keep 85% of every delivery fee—earning directly from customers and settling a simple 15% platform fee easily via M-PESA within administrator-configured balance thresholds.',
      'Clearing your platform fee via M-PESA keeps your account active for new errand offers (offers pause temporarily if a balance crosses the configured threshold until cleared). Consistent quality and accountability keep the network trusted for everyone.',
    ],
  },
  cancellation: {
    title: 'Cancellation & Dispute Policy (Pre-Launch Summary)',
    updated: 'Draft summary · Final fee thresholds confirmed at launch',
    paragraphs: [
      'Customers may cancel an errand free of charge inside the app while the platform is still searching for an available runner.',
      'Once an errand has been accepted by a runner or pickup verification has started, cancellation terms may depend on whether the runner has already travelled to the pickup point.',
      'If an errand cannot be dispatched after the automatic cascade of up to three runner attempts, customers can choose to retry dispatch or cancel immediately.',
      'For disputes involving missing items, incorrect drop-offs, or payment discrepancies, both parties should contact DashMtaani support with the errand reference so the operations team can review the digital pickup and delivery record.',
    ],
  },
};
