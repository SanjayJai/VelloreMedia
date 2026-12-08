import { Db, MongoClient } from 'mongodb';

const globalForMongo = globalThis as typeof globalThis & {
  _vmMongoClientPromise?: Promise<MongoClient>;
};

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in .env.local');
  }

  if (!globalForMongo._vmMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalForMongo._vmMongoClientPromise = client.connect();
  }

  return globalForMongo._vmMongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || 'velloremedia';
  return client.db(dbName);
}
