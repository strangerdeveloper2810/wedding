import type { APIRoute } from 'astro';
import { handlePreflight, jsonWithCors } from '../../lib/cors';

export const prerender = false;

export const OPTIONS: APIRoute = ({ request }) => handlePreflight(request);

export const GET: APIRoute = async ({ request, locals }) => {
  try {
    const db = locals.runtime?.env?.DB;
    if (!db) {
      return jsonWithCors(request, { wishes: [] });
    }

    const { results } = await db
      .prepare('SELECT id, name, message, created_at FROM wishes ORDER BY id DESC LIMIT 100')
      .all();

    return jsonWithCors(request, { wishes: results ?? [] });
  } catch (err) {
    console.error('GET /api/wishes error:', err);
    return jsonWithCors(request, { error: 'Server error' }, 500);
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const db = locals.runtime?.env?.DB;
    if (!db) {
      return jsonWithCors(request, { error: 'Database binding (DB) not configured.' }, 503);
    }

    const raw = await request.json().catch(() => null);
    if (!raw || typeof raw !== 'object') {
      return jsonWithCors(request, { error: 'Invalid JSON payload.' }, 400);
    }
    const body = raw as Record<string, unknown>;

    const name = String(body.name ?? '').trim();
    const message = String(body.message ?? '').trim();

    if (!name || name.length > 100) {
      return jsonWithCors(request, { error: 'Tên không hợp lệ.' }, 400);
    }
    if (!message || message.length > 1000) {
      return jsonWithCors(request, { error: 'Lời chúc không hợp lệ.' }, 400);
    }

    const inserted = await db
      .prepare('INSERT INTO wishes (name, message) VALUES (?, ?) RETURNING id, name, message, created_at')
      .bind(name, message)
      .first();

    return jsonWithCors(request, { wish: inserted }, 201);
  } catch (err) {
    console.error('POST /api/wishes error:', err);
    return jsonWithCors(request, { error: 'Server error' }, 500);
  }
};
