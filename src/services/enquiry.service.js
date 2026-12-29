import { normalizeIndianMobile } from '../utils/validation';

const SITE_VISITS_KEY = 'the_stories_naranpura_site_visits_v1';
const BROCHURE_ENQUIRIES_KEY = 'the_stories_naranpura_brochure_enquiries_v1';
const MAX_STORED_RECORDS = 100;
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

function safeReadList(key) {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function safeWriteList(key, items) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items.slice(0, MAX_STORED_RECORDS)));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function createClientReferenceId(prefix = 'AF') {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `${prefix}-${stamp}${rand}`;
}

export function isDuplicateSiteVisit(mobileNormalized, visitDate, bhk) {
  const fingerprint = `${mobileNormalized}|${visitDate}|${bhk}`;
  const cutoff = Date.now() - DUPLICATE_WINDOW_MS;
  return safeReadList(SITE_VISITS_KEY).some(
    (entry) => entry.fingerprint === fingerprint && Number(entry.ts) > cutoff,
  );
}

export function saveSiteVisitRecord(payload) {
  const now = Date.now();
  const mobileNormalized = normalizeIndianMobile(payload.mobile);
  const record = {
    referenceId: createClientReferenceId('AF'),
    project: payload.project || 'THE STORIES | NARANPURA',
    fullName: payload.fullName,
    mobile: `+91${mobileNormalized}`,
    email: payload.email || '',
    visitDate: payload.visitDate,
    bhk: payload.bhk,
    budget: payload.budget || '',
    message: payload.message || '',
    fingerprint: `${mobileNormalized}|${payload.visitDate}|${payload.bhk}`,
    ts: now,
    createdAt: new Date(now).toISOString(),
  };

  const existing = safeReadList(SITE_VISITS_KEY);
  safeWriteList(SITE_VISITS_KEY, [record, ...existing]);
  return record;
}

export function listSiteVisitRecords() {
  return safeReadList(SITE_VISITS_KEY).sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
}

export function deleteSiteVisitRecord(referenceId) {
  const next = safeReadList(SITE_VISITS_KEY).filter((item) => item.referenceId !== referenceId);
  safeWriteList(SITE_VISITS_KEY, next);
  return next;
}

export function saveBrochureEnquiryRecord(payload) {
  const now = Date.now();
  const mobileNormalized = normalizeIndianMobile(payload.mobile);
  const record = {
    referenceId: createClientReferenceId('AF-BR'),
    projectName: payload.projectName || 'THE STORIES | NARANPURA',
    brochureName: payload.brochureName || 'THE STORIES | NARANPURA Brochure',
    fullName: payload.fullName,
    mobile: `+91${mobileNormalized}`,
    email: payload.email,
    interestedIn: payload.interestedIn,
    budget: payload.budget || '',
    message: payload.message || '',
    ts: now,
    submittedAt: new Date(now).toISOString(),
  };

  const existing = safeReadList(BROCHURE_ENQUIRIES_KEY);
  safeWriteList(BROCHURE_ENQUIRIES_KEY, [record, ...existing]);
  return record;
}

export function listBrochureEnquiryRecords() {
  return safeReadList(BROCHURE_ENQUIRIES_KEY).sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
}

export function deleteBrochureEnquiryRecord(referenceId) {
  const next = safeReadList(BROCHURE_ENQUIRIES_KEY).filter((item) => item.referenceId !== referenceId);
  safeWriteList(BROCHURE_ENQUIRIES_KEY, next);
  return next;
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadRecordsCsv(records, type, filename) {
  const isVisits = type === 'visits';
  const headers = isVisits
    ? ['Reference ID', 'Project', 'Full Name', 'Mobile', 'Email', 'Visit Date', 'Configuration', 'Preference', 'Notes', 'Logged At']
    : ['Reference ID', 'Project', 'Dossier', 'Full Name', 'Mobile', 'Email', 'Interested In', 'Preference', 'Notes', 'Submitted At'];

  const rows = records.map((item) =>
    (isVisits
      ? [
          item.referenceId,
          item.project,
          item.fullName,
          item.mobile,
          item.email,
          item.visitDate,
          item.bhk,
          item.budget,
          item.message,
          item.createdAt,
        ]
      : [
          item.referenceId,
          item.projectName,
          item.brochureName,
          item.fullName,
          item.mobile,
          item.email,
          item.interestedIn,
          item.budget,
          item.message,
          item.submittedAt,
        ]
    ).map(escapeCsvCell).join(','),
  );

  const csvContent = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}
