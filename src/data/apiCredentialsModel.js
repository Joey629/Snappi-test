/**
 * Single source of truth for My Toki table and Toki detail page field values.
 */

import { CATALOG_PRODUCT_NAMES, getCatalogProductByName } from './apiCatalogModel';

/** Long use-case cell copy — generic for external demo (no internal project detail). */
export const USE_CASE_EXPANDED_TEXT =
  'Illustrative use case text for demo purposes only. Real requester context is not shown in external walkthroughs.';

/** Varied demo use-case copy for tables (short / medium / long) — all demo-safe. */
export const USE_CASE_MOCK_SAMPLES = [
  'Sandbox integration testing.',
  'Sample partner application.',
  'Short validation request.',
  USE_CASE_EXPANDED_TEXT,
  'Read-only analytics prototype.',
  'Placeholder narrative for UI review. No production systems referenced.',
  'Mobile client smoke test.',
  'Regional reporting workflow (illustrative).',
  'OK',
  'Webhook subscription lifecycle demo.'
];

const TOKI_DEMO_NAMES = [
  'Demo-Toki-01',
  'Demo-Toki-02',
  'Demo-Toki-03',
  'Demo-Toki-04',
  'Demo-Toki-05',
  'Demo-Toki-06',
  'Demo-Toki-07',
  'Demo-Toki-08',
  'Demo-Toki-09',
  'Demo-Toki-10',
  'Demo-Toki-11',
  'Demo-Toki-12',
  'Demo-Toki-13',
  'Demo-Toki-14',
  'Demo-Toki-15',
  'Demo-Toki-16'
];

const STATUSES = [
  'Active',
  'Pending',
  'Active',
  'Rejected',
  'Active',
  'Pending',
  'Active',
  'Rejected',
  'Active',
  'Pending',
  'Pending',
  'Pending',
  'Pending',
  'Active',
  'Rejected',
  'Pending'
];

const TIERS = [
  'Low',
  'High',
  'Silver',
  'Bronze',
  'Gold',
  'New',
  'Old',
  'Gold',
  'Silver',
  'Bronze',
  'Gold',
  'Silver',
  'Bronze',
  'High',
  'Low',
  'New'
];

/** Demo display names for My Toki “User” column (not the same as `owner` email). */
export const DEMO_TABLE_USER_NAMES = [
  'Morgan Chen',
  'Riley Park',
  'Jordan Okonkwo',
  'Samira Nasser',
  'Casey Wu',
  'Alex Rivera',
  'Jamie Frost',
  'Taylor Brooks',
  'Avery Singh',
  'Quinn Delgado',
  'Reese Malhotra',
  'Rowan Patel',
  'Skyler Gomez',
  'Drew Nakamura',
  'Blair Sato',
  'Cameron Ali'
];

/** Requester identities — anonymized for external demo screen shares. */
export const CREDENTIAL_OWNERS = [
  'applicant-aa@demo.example',
  'applicant-ab@demo.example',
  'applicant-ac@demo.example',
  'applicant-ad@demo.example',
  'applicant-ae@demo.example',
  'applicant-af@demo.example',
  'applicant-ag@demo.example',
  'applicant-ah@demo.example',
  'applicant-ai@demo.example',
  'applicant-aj@demo.example'
];

/** Owner assigned to newly requested Toki rows (demo “current user”). */
export const DEMO_CURRENT_USER_OWNER = 'demo.you@example.com';

/** Extra Roni labels for Request Toki modal (search / scroll demos) — generic only. */
const REQUESTABLE_RONI_EXTRA = [
  'Sample Roni G',
  'Sample Roni H',
  'Sample Roni I',
  'Sample Roni J',
  'Sample Roni K'
];

/** Ronis available in Request Toki modal (deduped, no placeholder row label) */
export const REQUESTABLE_RONI_NAMES = [...new Set([...CATALOG_PRODUCT_NAMES, ...REQUESTABLE_RONI_EXTRA])].sort((a, b) =>
  a.localeCompare(b)
);

const TOKI_MASK_STATES = [
  'viewed',
  'masked',
  'generating',
  'empty',
  'masked',
  'viewed',
  'generating',
  'empty',
  'masked',
  'viewed',
  'masked',
  'masked',
  'viewed',
  'generating',
  'masked',
  'viewed'
];

const REJECTION_REASONS = [
  null,
  null,
  null,
  'Request did not meet the illustrated approval criteria (demo).',
  null,
  null,
  null,
  'Scope or tier not approved for this sample Roni (demo).',
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null
];

/** Tier options for filters and Edit Toki modal */
export const CREDENTIAL_TIER_OPTIONS = ['Bronze', 'Gold', 'Silver', 'Low', 'High', 'New', 'Old'];

/**
 * Tier choices in Edit Toki modal — outline label + daily limit (matches design).
 * @type {{ value: string, description: string }[]}
 */
export const EDIT_MODAL_TIER_OPTIONS = [
  { value: 'High', description: '4000 per daily' },
  { value: 'Low', description: '1000 per daily' },
  { value: 'Silver', description: '1500 per daily' },
  { value: 'Gold', description: '2000 per daily' }
];

export const TIER_TOOLTIPS = {
  Bronze: '500 per daily',
  Gold: '5000 per daily',
  Silver: '1000 per daily',
  Low: '200 per daily',
  High: '10000 per daily',
  New: '100 per daily',
  Old: '50 per daily'
};

export const TIER_LIMIT = { High: 10000, Gold: 5000, Silver: 1000, Bronze: 500, Low: 200, New: 100, Old: 50 };

/** Same string shown in the Tier column tooltip in the table */
export function getTierTooltipText(tier) {
  return TIER_TOOLTIPS[tier] || `${tier} tier`;
}

const REQUESTED_TIME_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Format: Jan 24, 2026 10:15 (short month, day, year, 24h HH:MM, UTC components). */
export function formatRequestedTimeUtc(year, monthIndex0, day, hour, minute) {
  const mo = REQUESTED_TIME_MONTHS[monthIndex0];
  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  return `${mo} ${day}, ${year} ${hh}:${mm}`;
}

function formatRequestedTimeFromUtcMs(ms) {
  const d = new Date(ms);
  return formatRequestedTimeUtc(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate(),
    d.getUTCHours(),
    d.getUTCMinutes()
  );
}

/** Canonical “requested” stamp for new rows and tables (matches column format). */
export const REQUESTED_TIME_DISPLAY = formatRequestedTimeUtc(2026, 0, 24, 10, 15);

/** Toki names: letters (any case), digits, and hyphen only (validation UX). */
export const TOKI_NAME_PATTERN = /^[a-zA-Z0-9-]+$/;

export const TOKI_NAME_FORMAT_ERROR =
  "Only letters, numbers, and hyphens (-) are allowed. No spaces or other characters (e.g. 'My-Toki-01').";

export const TOKI_NAME_DUPLICATE_ERROR = 'Toki name already in use. Enter a unique name.';

export function buildCredentialsData() {
  return TOKI_DEMO_NAMES.map((name, i) => {
    const roniName = CATALOG_PRODUCT_NAMES[i % CATALOG_PRODUCT_NAMES.length];
    const catalog = getCatalogProductByName(roniName);
    return {
      id: `cred-${i}`,
      name,
      user: DEMO_TABLE_USER_NAMES[i % DEMO_TABLE_USER_NAMES.length],
      owner: catalog?.owner ?? CREDENTIAL_OWNERS[i % CREDENTIAL_OWNERS.length],
      roni: roniName,
      status: STATUSES[i],
      tier: TIERS[i],
      tokiRevealState: TOKI_MASK_STATES[i],
      requestedTime: formatRequestedTimeFromUtcMs(Date.UTC(2026, 0, 24, 10, 15) - i * 45 * 60 * 1000),
      rejectionReason: REJECTION_REASONS[i] || undefined,
      useCase: USE_CASE_MOCK_SAMPLES[i % USE_CASE_MOCK_SAMPLES.length]
    };
  });
}

/**
 * Demo rows for Roni catalog → product details → Toki tab (matches design: filters, expand, statuses).
 * @param {string} catalogRoniName — Current Roni product name from catalog
 */
export function buildCatalogDetailsTokiDemo(catalogRoniName) {
  const base = (suffix) =>
    `catalog-toki-rows-${catalogRoniName.replace(/\s+/g, '-').toLowerCase()}-${suffix}`;
  return [
    {
      id: base('1'),
      name: 'Catalog-demo-toki-01',
      roni: catalogRoniName,
      status: 'Active',
      tier: 'Low',
      tokiRevealState: 'viewed',
      requestedTime: REQUESTED_TIME_DISPLAY,
      useCase: USE_CASE_EXPANDED_TEXT
    },
    {
      id: base('2'),
      name: 'Catalog-demo-toki-02',
      roni: catalogRoniName,
      status: 'Active',
      tier: 'High',
      tokiRevealState: 'viewed',
      requestedTime: formatRequestedTimeFromUtcMs(Date.UTC(2026, 0, 24, 10, 15) - 45 * 60 * 1000),
      useCase: USE_CASE_EXPANDED_TEXT
    },
    {
      id: base('3'),
      name: 'Catalog-demo-toki-03',
      roni: catalogRoniName,
      status: 'Pending',
      tier: 'Low',
      tokiRevealState: 'masked',
      requestedTime: formatRequestedTimeFromUtcMs(Date.UTC(2026, 0, 24, 10, 15) - 90 * 60 * 1000),
      useCase: USE_CASE_EXPANDED_TEXT
    }
  ];
}
