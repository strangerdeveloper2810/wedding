import type { APIRoute } from 'astro';
import { handlePreflight, jsonWithCors } from '../../../lib/cors';

export const prerender = false;

export const OPTIONS: APIRoute = ({ request }) => handlePreflight(request);

export const GET: APIRoute = async ({ request, locals }) => {
  try {
    const env = locals.runtime?.env;
    const expected = env?.ADMIN_PASSWORD || import.meta.env.ADMIN_PASSWORD;
    if (!expected) {
      return jsonWithCors(request, { error: 'ADMIN_PASSWORD is not configured.' }, 503);
    }

    const provided = request.headers.get('x-admin-password') ?? '';
    if (provided !== expected) {
      return jsonWithCors(request, { error: 'Unauthorized' }, 401);
    }

    const db = env?.DB;
    if (!db) {
      return jsonWithCors(request, { error: 'Database binding (DB) not configured.' }, 503);
    }

    const { results } = await db
      .prepare('SELECT id, guest_name, attendance, guest_count, message, created_at FROM rsvp ORDER BY id DESC')
      .all();

    return jsonWithCors(request, { rows: results ?? [] });
  } catch (err) {
    console.error('GET /api/admin/rsvp error:', err);
    return jsonWithCors(request, { error: 'Server error' }, 500);
  }
};
