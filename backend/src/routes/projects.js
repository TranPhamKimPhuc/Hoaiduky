import { Router } from 'express';
import * as store from '../db/store.js';
import { HttpError } from '../middleware/errors.js';

const router = Router();
export const STATUSES = ['idea', 'in_progress', 'paused', 'done'];

// Bọc async handler để lỗi đi vào errorHandler
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

function validate(body, partial = false) {
  const out = {};
  if (!partial || body.name !== undefined) {
    const name = String(body.name ?? '').trim();
    if (!name) throw new HttpError(400, 'Tên dự án là bắt buộc');
    out.name = name.slice(0, 120);
  }
  if (body.description !== undefined) out.description = String(body.description).slice(0, 2000);
  if (body.link !== undefined) out.link = String(body.link).trim();
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) throw new HttpError(400, 'Trạng thái không hợp lệ');
    out.status = body.status;
  } else if (!partial) out.status = 'idea';
  if (body.tags !== undefined) {
    const tags = Array.isArray(body.tags) ? body.tags : String(body.tags).split(',');
    out.tags = [...new Set(tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean))];
  } else if (!partial) out.tags = [];
  if (!partial) {
    out.description ??= '';
    out.link ??= '';
  }
  return out;
}

// GET /api/projects?q=&status=&tag=
router.get('/', wrap(async (req, res) => {
  const { q, status, tag } = req.query;
  let list = await store.getAll();
  if (q) {
    const s = String(q).toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
  }
  if (status) list = list.filter((p) => p.status === status);
  if (tag) list = list.filter((p) => p.tags.includes(String(tag).toLowerCase()));
  res.json(list);
}));

// GET /api/projects/stats
router.get('/stats', wrap(async (_req, res) => {
  const list = await store.getAll();
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  const tags = {};
  for (const p of list) {
    byStatus[p.status] = (byStatus[p.status] || 0) + 1;
    for (const t of p.tags) tags[t] = (tags[t] || 0) + 1;
  }
  res.json({ total: list.length, byStatus, tags });
}));

router.get('/:id', wrap(async (req, res) => {
  const item = await store.getById(req.params.id);
  if (!item) throw new HttpError(404, 'Không tìm thấy dự án');
  res.json(item);
}));

router.post('/', wrap(async (req, res) => {
  res.status(201).json(await store.create(validate(req.body)));
}));

router.put('/:id', wrap(async (req, res) => {
  const item = await store.update(req.params.id, validate(req.body, true));
  if (!item) throw new HttpError(404, 'Không tìm thấy dự án');
  res.json(item);
}));

router.delete('/:id', wrap(async (req, res) => {
  if (!(await store.remove(req.params.id))) throw new HttpError(404, 'Không tìm thấy dự án');
  res.status(204).end();
}));

export default router;
