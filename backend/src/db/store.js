// Lưu trữ đơn giản bằng file JSON - đủ cho chạy local.
// Sau này có thể thay bằng SQLite / Postgres / Supabase mà không đổi routes.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL
  ? '/tmp/hoaiduky-data'
  : path.resolve(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'projects.json');

const seed = () => {
  const now = new Date().toISOString();
  return [
    {
      id: crypto.randomUUID(),
      name: 'Website portfolio',
      description: 'Trang giới thiệu bản thân và các dự án đã làm.',
      status: 'in_progress',
      tags: ['web', 'react'],
      link: 'https://github.com/',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'App quản lý chi tiêu',
      description: 'Ứng dụng ghi chép thu chi hằng ngày.',
      status: 'idea',
      tags: ['mobile'],
      link: '',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Hệ thống lưu trữ dự án',
      description: 'Chính là dự án này!',
      status: 'done',
      tags: ['web', 'node'],
      link: '',
      createdAt: now,
      updatedAt: now,
    },
  ];
};

let cache = null;
let writing = Promise.resolve();

async function load() {
  if (cache) return cache;
  try {
    cache = JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch {
    cache = seed();
    await persist();
  }
  return cache;
}

function persist() {
  writing = writing.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(cache, null, 2), 'utf8');
  });
  return writing;
}

export async function getAll() {
  return [...(await load())];
}

export async function getById(id) {
  return (await load()).find((p) => p.id === id) || null;
}

export async function create(data) {
  const list = await load();
  const now = new Date().toISOString();
  const item = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  list.unshift(item);
  await persist();
  return item;
}

export async function update(id, data) {
  const list = await load();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...data, id, updatedAt: new Date().toISOString() };
  await persist();
  return list[idx];
}

export async function remove(id) {
  const list = await load();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  list.splice(idx, 1);
  await persist();
  return true;
}
