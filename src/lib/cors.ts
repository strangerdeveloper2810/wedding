const ALLOWED_ORIGINS = new Set([
  'https://weddingthaothanhtuananh.surge.sh',
  'https://weddingthaothanhtuananh.nguyenmaster3012.workers.dev',
  'http://localhost:4321',
]);

/** Build CORS headers for cross-origin frontend requests (e.g. Surge.sh -> Workers D1 API). */
export function corsHeaders(request: Request): HeadersInit {
  const origin = request.headers.get('origin') ?? '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin)
    ? origin
    : 'https://weddingthaothanhtuananh.surge.sh';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-password',
    'Vary': 'Origin',
  };
}

export function jsonWithCors(request: Request, data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: corsHeaders(request) });
}

export function handlePreflight(request: Request): Response {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}
