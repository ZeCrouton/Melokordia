import { openDB } from 'idb'
import { defaultData, sanitize, type SaveData } from './schema'

const DB_NAME = 'melokordia'
const STORE = 'kv'
const KEY = 'save'

// Version d'IndexedDB (structure technique), distincte de SCHEMA_VERSION (format des données).
const open = () =>
  openDB(DB_NAME, 1, {
    upgrade(db) {
      db.createObjectStore(STORE)
    },
  })

export async function loadData(): Promise<SaveData> {
  const db = await open()
  const raw = await db.get(STORE, KEY)
  return raw ? sanitize(raw) : defaultData()
}

export async function saveData(data: SaveData): Promise<void> {
  const db = await open()
  await db.put(STORE, data, KEY)
}

export async function clearData(): Promise<void> {
  const db = await open()
  await db.delete(STORE, KEY)
}
