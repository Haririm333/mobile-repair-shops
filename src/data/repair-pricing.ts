export const PHONE_BRANDS = [
  'Apple',
  'Samsung',
  'OnePlus',
  'Xiaomi / Redmi',
  'Vivo',
  'Oppo',
  'Realme',
  'Other',
] as const;

export type PhoneBrand = (typeof PHONE_BRANDS)[number];

export const REPAIR_PROBLEMS = [
  'Screen damage',
  'Battery issue',
  'Charging port',
  'Camera problem',
  'Water damage',
  'Software issue',
] as const;

export type RepairProblem = (typeof REPAIR_PROBLEMS)[number];

export interface RepairEstimate {
  minPrice: number;
  maxPrice: number;
  turnaround: string;
  note: string;
}

type BrandPricingTable = Record<RepairProblem, RepairEstimate>;

/**
 * Sample repair cost & turnaround data for demonstration purposes.
 * Edit values here to adjust any brand/problem estimate without touching UI code.
 */
export const OTHER_FALLBACK_PRICING: BrandPricingTable = {
  'Screen damage': {
    minPrice: 1499,
    maxPrice: 5499,
    turnaround: '2 – 4 hours (subject to display stock)',
    note: 'Varies by LCD vs OLED panel and model availability.',
  },
  'Battery issue': {
    minPrice: 999,
    maxPrice: 2499,
    turnaround: '1 – 2 hours',
    note: 'Includes cell inspection and adhesive resealing.',
  },
  'Charging port': {
    minPrice: 499,
    maxPrice: 1499,
    turnaround: '1 – 3 hours',
    note: 'Covers port cleaning, flex cable, or sub-board service.',
  },
  'Camera problem': {
    minPrice: 1299,
    maxPrice: 3999,
    turnaround: '2 – 4 hours',
    note: 'Depends on outer lens glass vs full sensor module.',
  },
  'Water damage': {
    minPrice: 799,
    maxPrice: 3499,
    turnaround: '4 – 24 hours diagnostic',
    note: 'Initial cleaning and corrosion check before final quote.',
  },
  'Software issue': {
    minPrice: 299,
    maxPrice: 999,
    turnaround: '1 – 2 hours',
    note: 'Boot loops, OS recovery, or storage optimisation.',
  },
};

export const REPAIR_PRICING_MATRIX: Record<PhoneBrand, BrandPricingTable> = {
  Apple: {
    'Screen damage': {
      minPrice: 3499,
      maxPrice: 18999,
      turnaround: '2 – 4 hours',
      note: 'Depends on iPhone generation and OLED/LCD display assembly.',
    },
    'Battery issue': {
      minPrice: 1999,
      maxPrice: 4999,
      turnaround: '1 – 2 hours',
      note: 'Includes battery health check and frame sealing.',
    },
    'Charging port': {
      minPrice: 1299,
      maxPrice: 3499,
      turnaround: '2 – 3 hours',
      note: 'Lightning or USB-C dock flex inspection and replacement.',
    },
    'Camera problem': {
      minPrice: 2499,
      maxPrice: 9499,
      turnaround: '2 – 4 hours',
      note: 'Rear module or sapphire lens glass replacement.',
    },
    'Water damage': {
      minPrice: 1499,
      maxPrice: 6999,
      turnaround: '6 – 24 hours diagnostic',
      note: 'Ultrasonic cleaning and board inspection required first.',
    },
    'Software issue': {
      minPrice: 499,
      maxPrice: 1499,
      turnaround: '1 – 2 hours',
      note: 'iOS restore, recovery mode exit, or firmware update.',
    },
  },
  Samsung: {
    'Screen damage': {
      minPrice: 2499,
      maxPrice: 16499,
      turnaround: '2 – 4 hours',
      note: 'Varies widely between A/M series LCD and S/Z AMOLED displays.',
    },
    'Battery issue': {
      minPrice: 1299,
      maxPrice: 3299,
      turnaround: '1 – 2 hours',
      note: 'Cell replacement with rear cover re-bonding.',
    },
    'Charging port': {
      minPrice: 799,
      maxPrice: 2299,
      turnaround: '1 – 3 hours',
      note: 'USB-C sub-board replacement and fast-charge test.',
    },
    'Camera problem': {
      minPrice: 1699,
      maxPrice: 6499,
      turnaround: '2 – 4 hours',
      note: 'Covers lens glass, OIS camera module, or focus calibration.',
    },
    'Water damage': {
      minPrice: 999,
      maxPrice: 4999,
      turnaround: '6 – 24 hours diagnostic',
      note: 'Internal drying, corrosion cleaning, and component test.',
    },
    'Software issue': {
      minPrice: 399,
      maxPrice: 1199,
      turnaround: '1 – 2 hours',
      note: 'One UI firmware flashing or stability troubleshooting.',
    },
  },
  OnePlus: {
    'Screen damage': {
      minPrice: 2299,
      maxPrice: 12999,
      turnaround: '2 – 4 hours',
      note: 'Depends on Nord series vs flagship AMOLED panel.',
    },
    'Battery issue': {
      minPrice: 1199,
      maxPrice: 2799,
      turnaround: '1 – 2 hours',
      note: 'Includes fast-charge temperature sensor verification.',
    },
    'Charging port': {
      minPrice: 699,
      maxPrice: 1899,
      turnaround: '1 – 2 hours',
      note: 'USB-C charging board and Warp/SuperVOOC check.',
    },
    'Camera problem': {
      minPrice: 1499,
      maxPrice: 4999,
      turnaround: '2 – 3 hours',
      note: 'Main or ultra-wide camera module replacement.',
    },
    'Water damage': {
      minPrice: 899,
      maxPrice: 4299,
      turnaround: '4 – 24 hours diagnostic',
      note: 'Board-level drying and moisture remediation.',
    },
    'Software issue': {
      minPrice: 349,
      maxPrice: 999,
      turnaround: '1 – 2 hours',
      note: 'OxygenOS recovery and boot-loop repair.',
    },
  },
  'Xiaomi / Redmi': {
    'Screen damage': {
      minPrice: 1499,
      maxPrice: 6999,
      turnaround: '2 – 3 hours',
      note: 'IPS LCD and AMOLED replacement options by model.',
    },
    'Battery issue': {
      minPrice: 999,
      maxPrice: 1999,
      turnaround: '1 – 2 hours',
      note: 'High-capacity cell replacement and charging test.',
    },
    'Charging port': {
      minPrice: 499,
      maxPrice: 1299,
      turnaround: '1 – 2 hours',
      note: 'Sub-board USB-C port and microphone module service.',
    },
    'Camera problem': {
      minPrice: 1299,
      maxPrice: 3499,
      turnaround: '2 – 3 hours',
      note: 'Camera glass or sensor module replacement.',
    },
    'Water damage': {
      minPrice: 799,
      maxPrice: 2999,
      turnaround: '4 – 24 hours diagnostic',
      note: 'Cleaning and short-circuit isolation diagnostic.',
    },
    'Software issue': {
      minPrice: 299,
      maxPrice: 899,
      turnaround: '1 – 2 hours',
      note: 'MIUI / HyperOS recovery and firmware repair.',
    },
  },
  Vivo: {
    'Screen damage': {
      minPrice: 1599,
      maxPrice: 7999,
      turnaround: '2 – 3 hours',
      note: 'Varies between Y/T series LCD and V/X series curved AMOLED.',
    },
    'Battery issue': {
      minPrice: 999,
      maxPrice: 2199,
      turnaround: '1 – 2 hours',
      note: 'Battery replacement and standby drain check.',
    },
    'Charging port': {
      minPrice: 499,
      maxPrice: 1399,
      turnaround: '1 – 2 hours',
      note: 'Charging strip replacement and cable fitment test.',
    },
    'Camera problem': {
      minPrice: 1299,
      maxPrice: 3799,
      turnaround: '2 – 3 hours',
      note: 'Front/rear module or protective glass replacement.',
    },
    'Water damage': {
      minPrice: 799,
      maxPrice: 3199,
      turnaround: '4 – 24 hours diagnostic',
      note: 'Liquid cleanup and component-by-component testing.',
    },
    'Software issue': {
      minPrice: 299,
      maxPrice: 899,
      turnaround: '1 – 2 hours',
      note: 'Funtouch OS repair and system stability reset.',
    },
  },
  Oppo: {
    'Screen damage': {
      minPrice: 1599,
      maxPrice: 7499,
      turnaround: '2 – 3 hours',
      note: 'Covers A-series and Reno-series display assemblies.',
    },
    'Battery issue': {
      minPrice: 999,
      maxPrice: 2199,
      turnaround: '1 – 2 hours',
      note: 'Replacement cell and VOOC charging check.',
    },
    'Charging port': {
      minPrice: 499,
      maxPrice: 1399,
      turnaround: '1 – 2 hours',
      note: 'USB-C charging board or connector repair.',
    },
    'Camera problem': {
      minPrice: 1299,
      maxPrice: 3699,
      turnaround: '2 – 3 hours',
      note: 'Lens glass or camera sensor module replacement.',
    },
    'Water damage': {
      minPrice: 799,
      maxPrice: 3199,
      turnaround: '4 – 24 hours diagnostic',
      note: 'Motherboard cleaning and moisture damage inspection.',
    },
    'Software issue': {
      minPrice: 299,
      maxPrice: 899,
      turnaround: '1 – 2 hours',
      note: 'ColorOS firmware recovery and software fixes.',
    },
  },
  Realme: {
    'Screen damage': {
      minPrice: 1499,
      maxPrice: 6499,
      turnaround: '2 – 3 hours',
      note: 'LCD and AMOLED display assemblies across Realme models.',
    },
    'Battery issue': {
      minPrice: 999,
      maxPrice: 1999,
      turnaround: '1 – 2 hours',
      note: 'New battery cell with adhesive fitting.',
    },
    'Charging port': {
      minPrice: 499,
      maxPrice: 1299,
      turnaround: '1 – 2 hours',
      note: 'Charging port sub-board replacement.',
    },
    'Camera problem': {
      minPrice: 1299,
      maxPrice: 3299,
      turnaround: '2 – 3 hours',
      note: 'Rear or selfie camera replacement.',
    },
    'Water damage': {
      minPrice: 799,
      maxPrice: 2899,
      turnaround: '4 – 24 hours diagnostic',
      note: 'Liquid cleaning and circuit inspection.',
    },
    'Software issue': {
      minPrice: 299,
      maxPrice: 899,
      turnaround: '1 – 2 hours',
      note: 'OS update recovery and performance troubleshooting.',
    },
  },
  Other: OTHER_FALLBACK_PRICING,
};

export function getRepairEstimate(
  brand: PhoneBrand,
  problem: RepairProblem
): RepairEstimate {
  const brandTable = REPAIR_PRICING_MATRIX[brand] ?? OTHER_FALLBACK_PRICING;
  return brandTable[problem] ?? OTHER_FALLBACK_PRICING[problem];
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
