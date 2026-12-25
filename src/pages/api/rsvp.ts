import type { APIRoute } from 'astro';
import { handlePreflight, jsonWithCors } from '../../lib/cors';

export const prerender = false;

const VALID_ATTENDANCE = new Set(['nha_gai', 'nha_trai', 'ca_hai', 'khong']);

export const OPTIONS: APIRoute = ({ request }) => handlePreflight(request);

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

    const guestName = String(body.guest_name ?? '').trim();
    const attendance = String(body.attendance ?? '').trim();
    const guestCount = Number(body.guest_count ?? 1);
    const message = body.message ? String(body.message).trim() : null;

    if (!guestName || guestName.length > 100) {
      return jsonWithCors(request, { error: 'Tên khách không hợp lệ.' }, 400);
    }
    if (!VALID_ATTENDANCE.has(attendance)) {
      return jsonWithCors(request, { error: 'Lựa chọn tham dự không hợp lệ.' }, 400);
    }
    if (!Number.isInteger(guestCount) || guestCount < 0 || guestCount > 20) {
      return jsonWithCors(request, { error: 'Số người tham dự phải từ 0 đến 20.' }, 400);
    }
    if (message && message.length > 1000) {
      return jsonWithCors(request, { error: 'Lời nhắn tối đa 1000 ký tự.' }, 400);
    }

    await db
      .prepare('INSERT INTO rsvp (guest_name, attendance, guest_count, message) VALUES (?, ?, ?, ?)')
      .bind(guestName, attendance, guestCount, message)
      .run();

    return jsonWithCors(request, { ok: true }, 201);
  } catch (err) {
    console.error('POST /api/rsvp error:', err);
    return jsonWithCors(request, { error: 'Server error' }, 500);
  }
};
