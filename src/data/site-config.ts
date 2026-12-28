export type NavLink = {
  label: string;
  href: string;
};

export type RepairServiceItem = {
  id: string;
  title: string;
  description: string;
  samplePrice: string;
  iconName:
    | 'smartphone'
    | 'battery-charging'
    | 'plug-zap'
    | 'camera'
    | 'droplets'
    | 'cpu';
};

export type ExplodedComponentItem = {
  id: 'screen' | 'battery' | 'motherboard' | 'camera' | 'back-cover';
  order: number;
  name: string;
  serviceTitle: string;
  description: string;
  axisHint: string;
};

export type ProcessStepItem = {
  step: string;
  title: string;
  description: string;
  iconName: 'calendar-check' | 'search-check' | 'wrench' | 'package-check';
};

export type WhyUsItem = {
  title: string;
  description: string;
  iconName: 'user-check' | 'shield-check' | 'receipt' | 'clock';
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/**
 * Site-wide configuration for the Mobile Repair Shops Concept Demo.
 * Shop owners adopting this template can set `whatsappNumber` (digits only with country code,
 * e.g., "9198XXXXXXXX") and replace the clearly marked placeholder business details.
 */
export const siteConfig = {
  brandName: 'Mobile Repair Shops',
  demoLabel: 'Concept Demo',
  demoSummary:
    'Interactive concept website demonstrating how an independent mobile phone repair shop can present services, sample pricing, and repair bookings online.',
  /**
   * Leave empty ("") in the concept demo so no real phone number is invented.
   * When configured with a valid country-coded number (10-15 digits, e.g. "919812345678"),
   * WhatsApp buttons open `https://wa.me/<number>`.
   */
  whatsappNumber: '',
  defaultWhatsAppMessage:
    'Hello, I would like to enquire about a mobile phone repair estimate.',
  placeholderBusiness: {
    address: 'Shop No. 12, Placeholder Market Road, City Centre (Demo Address)',
    hours: 'Mon – Sat: 10:00 AM – 8:00 PM (Placeholder Hours)',
    phone: '+91 00000 00000 (Placeholder Number)',
    notice:
      'All contact details, sample prices, and turnaround estimates on this page are placeholders for demonstration purposes.',
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'FAQ', href: '#faq' },
  ] satisfies NavLink[],
  explodedComponents: [
    {
      id: 'screen',
      order: 1,
      name: 'Screen',
      serviceTitle: 'Screen replacement',
      description:
        'OLED/LCD assembly replacement for cracked glass, dead pixels, or unresponsive touch.',
      axisHint: 'Front display assembly',
    },
    {
      id: 'battery',
      order: 2,
      name: 'Battery',
      serviceTitle: 'Battery replacement',
      description:
        'Safe removal and replacement of degraded, fast-draining, or swollen cells.',
      axisHint: 'Internal power cell',
    },
    {
      id: 'motherboard',
      order: 3,
      name: 'Motherboard',
      serviceTitle: 'Board-level repair',
      description:
        'Micro-soldering diagnostics, connector repair, and power-rail troubleshooting.',
      axisHint: 'Main logic board',
    },
    {
      id: 'camera',
      order: 4,
      name: 'Camera',
      serviceTitle: 'Camera repair',
      description:
        'Multi-lens module and protective lens glass replacement for clear focus.',
      axisHint: 'Rear optical module',
    },
    {
      id: 'back-cover',
      order: 5,
      name: 'Back cover',
      serviceTitle: 'Back-cover replacement',
      description:
        'Precision rear housing restoration for shattered glass or bent frames.',
      axisHint: 'Rear glass enclosure',
    },
  ] satisfies ExplodedComponentItem[],
  repairServices: [
    {
      id: 'screen-replacement',
      title: 'Screen Replacement',
      description: 'Fix cracked, broken, or unresponsive displays.',
      samplePrice: '₹1,499',
      iconName: 'smartphone',
    },
    {
      id: 'battery-replacement',
      title: 'Battery Replacement',
      description: 'Restore battery performance and reliability.',
      samplePrice: '₹999',
      iconName: 'battery-charging',
    },
    {
      id: 'charging-port-repair',
      title: 'Charging Port Repair',
      description: 'Resolve charging and connection problems.',
      samplePrice: '₹499',
      iconName: 'plug-zap',
    },
    {
      id: 'camera-repair',
      title: 'Camera Repair',
      description: 'Repair blurry, damaged, or malfunctioning cameras.',
      samplePrice: '₹1,299',
      iconName: 'camera',
    },
    {
      id: 'water-damage',
      title: 'Water Damage',
      description: 'Diagnose and treat liquid-related phone damage.',
      samplePrice: '₹799',
      iconName: 'droplets',
    },
    {
      id: 'software-repair',
      title: 'Software Repair',
      description: 'Resolve software issues and performance problems.',
      samplePrice: '₹299',
      iconName: 'cpu',
    },
  ] satisfies RepairServiceItem[],
  processSteps: [
    {
      step: '01',
      title: 'Book',
      description: 'Submit a repair request online with your phone model and issue.',
      iconName: 'calendar-check',
    },
    {
      step: '02',
      title: 'Diagnose',
      description: 'A technician inspects the device and confirms the exact issue.',
      iconName: 'search-check',
    },
    {
      step: '03',
      title: 'Repair',
      description: 'Required repairs are carried out carefully with quality parts.',
      iconName: 'wrench',
    },
    {
      step: '04',
      title: 'Collect',
      description: 'Test the device after repair and collect it with clarity on work done.',
      iconName: 'package-check',
    },
  ] satisfies ProcessStepItem[],
  whyUsPoints: [
    {
      title: 'Skilled Technicians',
      description: 'Professional diagnosis and careful repairs.',
      iconName: 'user-check',
    },
    {
      title: 'Quality Parts',
      description: 'Appropriate replacement components.',
      iconName: 'shield-check',
    },
    {
      title: 'Transparent Estimates',
      description: 'Understand expected costs before proceeding.',
      iconName: 'receipt',
    },
    {
      title: 'Customer Convenience',
      description: 'Simple booking and a straightforward repair process.',
      iconName: 'clock',
    },
  ] satisfies WhyUsItem[],
  faqItems: [
    {
      id: 'repair-time',
      question: 'How long does a typical phone repair take?',
      answer:
        'Routine jobs such as battery or charging port replacements can often be completed within a few hours, depending on parts availability. Board-level or liquid-damage diagnostics typically require additional inspection time before an exact timeline is confirmed.',
    },
    {
      id: 'appointment-needed',
      question: 'Do I need to book an appointment?',
      answer:
        'Booking ahead helps a shop prepare the right diagnostic bay and check component availability in advance, though walk-in visits are typically accommodated based on daily technician workload.',
    },
    {
      id: 'all-brands',
      question: 'Can you repair all phone brands?',
      answer:
        'Most popular smartphone brands — including Apple, Samsung, OnePlus, Xiaomi, Redmi, Vivo, Oppo, and Realme — can be inspected and repaired. Rare models or specialty parts may require an initial diagnostic check to confirm component sourcing.',
    },
    {
      id: 'data-safety',
      question: 'Will my data be safe during repair?',
      answer:
        'Hardware replacements like screens, batteries, and cameras do not normally require erasing device storage. Even so, shops recommend backing up important files beforehand, especially before software troubleshooting or liquid-damage treatment.',
    },
    {
      id: 'final-prices',
      question: 'Are the displayed prices final?',
      answer:
        'No. All figures displayed on this site are illustrative sample estimates. Final pricing depends on the exact device model, component grade chosen, and physical inspection by a technician.',
    },
    {
      id: 'warranty',
      question: 'Do you provide a warranty on repairs?',
      answer:
        'In a live shop implementation, any service coverage terms depend on the individual repair shop and the specific replacement part used, and should be confirmed on your repair receipt before work begins.',
    },
  ] satisfies FaqItem[],
} as const;

/**
 * Returns a valid WhatsApp `wa.me` URL if `siteConfig.whatsappNumber` has been
 * configured with a valid international phone number (10–15 digits), or `null`
 * when running in demo fallback mode.
 */
export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15 || /^0+$/.test(digits)) {
    return null;
  }
  const message = encodeURIComponent(
    customMessage ?? siteConfig.defaultWhatsAppMessage
  );
  return `https://wa.me/${digits}?text=${message}`;
}
