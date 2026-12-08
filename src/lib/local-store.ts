import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_POPUP_SETTINGS, type PopupSettings } from './popup-defaults';

export interface LocalEnquiryDoc {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  location: string;
  interestedServices: string[];
  packageName: string;
  message: string;
  sourceType: string;
  sourcePage: string;
  couponCode: string;
  status: string;
  adminNotes: string;
  emailSent: boolean;
  emailNote: string;
  createdAt: string;
  updatedAt: string;
}

interface LocalStoreData {
  enquiries: LocalEnquiryDoc[];
  popupSettings: PopupSettings;
}

const STORE_PATH = path.join(process.cwd(), '.vm-local-db.json');

function readStore(): LocalStoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
      return {
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
        popupSettings: parsed.popupSettings ?? DEFAULT_POPUP_SETTINGS,
      };
    }
  } catch {
    // Fallback to clean store
  }
  return {
    enquiries: [],
    popupSettings: DEFAULT_POPUP_SETTINGS,
  };
}

function writeStore(data: LocalStoreData): void {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export function getLocalPopupSettings(): PopupSettings {
  return readStore().popupSettings;
}

export function saveLocalPopupSettings(settings: PopupSettings): PopupSettings {
  const store = readStore();
  store.popupSettings = settings;
  writeStore(store);
  return settings;
}

export function listLocalEnquiries(): LocalEnquiryDoc[] {
  return readStore().enquiries;
}

export function insertLocalEnquiry(doc: Omit<LocalEnquiryDoc, 'id'>): LocalEnquiryDoc {
  const store = readStore();
  const created: LocalEnquiryDoc = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...doc,
  };
  store.enquiries.unshift(created);
  writeStore(store);
  return created;
}

export function updateLocalEnquiry(
  id: string,
  patch: { status?: string; adminNotes?: string; emailSent?: boolean; emailNote?: string },
): void {
  const store = readStore();
  store.enquiries = store.enquiries.map((row) =>
    row.id === id
      ? {
          ...row,
          ...patch,
          updatedAt: new Date().toISOString(),
        }
      : row,
  );
  writeStore(store);
}
