import { sql } from './neon';

// Confere se o pedido traz um token de sessão válido do painel /admin.
// O painel manda o token no cabeçalho Authorization: Bearer <token>.
export async function isAdmin(req: Request): Promise<boolean> {
    if (!sql) return false;
    const header = req.headers.get('authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (!token) return false;
    const rows = await sql`
      SELECT 1 FROM neon_auth."session"
      WHERE token = ${token} AND "expiresAt" > NOW()
      LIMIT 1
    `;
    return rows.length > 0;
}

export function unauthorized() {
    return new Response(JSON.stringify({ error: 'Faça login no painel para fazer essa alteração.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
    });
}
