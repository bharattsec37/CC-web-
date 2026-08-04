import fs from "fs/promises";
import path from "path";

const DB_PATH = path.join(process.cwd(), "database.json");

interface DBState {
  registrations: any[];
  contacts: any[];
}

const defaultState: DBState = {
  registrations: [],
  contacts: []
};

// Initialize DB if it doesn't exist
async function initDB() {
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(defaultState, null, 2));
  }
}

export async function getDB(): Promise<DBState> {
  await initDB();
  const data = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(data);
}

export async function saveDB(data: DBState): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

export async function addRegistration(data: any) {
  const db = await getDB();
  const newReg = {
    id: `reg_${Date.now()}`,
    createdAt: new Date().toISOString(),
    ...data
  };
  db.registrations.push(newReg);
  await saveDB(db);
  return newReg;
}

export async function addContact(data: any) {
  const db = await getDB();
  const newContact = {
    id: `msg_${Date.now()}`,
    createdAt: new Date().toISOString(),
    ...data
  };
  db.contacts.push(newContact);
  await saveDB(db);
  return newContact;
}
