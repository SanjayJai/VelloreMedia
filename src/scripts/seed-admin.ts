import fs from 'node:fs';
import path from 'node:path';
import { ensureSeededAdmin } from '../lib/auth';
import { getDb, getMongoClient } from '../lib/mongodb';
import { DEFAULT_POPUP_SETTINGS } from '../lib/popup-defaults';

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    return;
  }
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) {
      continue;
    }
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function runSeeder() {
  loadEnvFile(path.join(process.cwd(), '.env.local'));
  loadEnvFile(path.join(process.cwd(), '.env'));

  const adminResult = await ensureSeededAdmin();
  const db = await getDb();

  const popupCollection = db.collection('popup_settings');
  const existingPopup = await popupCollection.findOne({ key: 'global_offer_popup' });
  if (!existingPopup) {
    await popupCollection.insertOne({
      key: 'global_offer_popup',
      ...DEFAULT_POPUP_SETTINGS,
      updatedAt: new Date().toISOString(),
    });
  }

  process.stdout.write(
    `Admin seed complete for ${adminResult.email} (created=${String(adminResult.created)}). Global popup settings ready.\n`,
  );

  const client = await getMongoClient();
  await client.close();
}

runSeeder().catch((err) => {
  process.stderr.write(`Seeder failed: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
