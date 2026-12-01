// api/turnos.js — Vercel Serverless Function
// Gestión de "Turnos del Mes" — Cope Burgers Puerto Madero
// Persistencia vía ntfy.sh + caché en memoria del worker (mismo patrón que api/orders.js)

const CAJA_MASTER_PIN = process.env.CAJA_MASTER_PIN || '2904';
const KIOSK_TOKEN = process.env.KIOSK_TOKEN || 'CopeMadero2026.';
const NTFY_TOPIC = process.env.TURNOS_TOPIC || 'cope-madero-turnos-v1';

// Memoria volátil en el worker serverless (fallback rápido / respuestas instantáneas)
let serverlessMemoryTurnos = [];
let serverlessMemoryFichador = {
  updatedAt: null,
  activeShifts: [],
  recentShifts: []
};

function genId() {
  return 'TURN-' + Date.now().toString() + '-' + Math.floor(Math.random() * 9000 + 1000);
}

function isAuthorized(req) {
  const pin = req.headers['x-caja-pin'] || req.query.pin;
  const token = req.headers['x-kiosk-token'];
  return String(pin || '').trim() === CAJA_MASTER_PIN || String(token || '').trim() === KIOSK_TOKEN;
}

function normalizeTurno(t) {
  if (!t || typeof t !== 'object') return null;
  const id = String(t.id || genId()).trim();
  const fecha = String(t.fecha || '').trim();
  const empleadoId = String(t.empleadoId || '').trim();
  const empleadoNombre = String(t.empleadoNombre || 'Empleado').trim();
  const franco = Boolean(t.franco || t.tipo === 'franco');
  const horaInicio = franco ? '' : String(t.horaInicio || '').trim();
  const horaFin = franco ? '' : String(t.horaFin || '').trim();
  if (!fecha || !empleadoId || !empleadoNombre) return null;
  if (!franco && (!horaInicio || !horaFin)) return null;
  return {
    id,
    fecha,
    empleadoId,
    empleadoNombre,
    tipo: franco ? 'franco' : 'turno',
    franco,
    horaInicio,
    horaFin,
    puesto: t.puesto ? String(t.puesto).trim() : '',
    notas: t.notas ? String(t.notas).trim() : ''
  };
}

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, X-Caja-Pin, X-Kiosk-Token'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const month = url.searchParams.get('month');

  // Publicar el estado actualizado de la lista en ntfy.sh
  async function publishToNtfy(turnos, title, tags) {
    try {
      await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
        method: 'POST',
        headers: {
          'Title': title,
          'Tags': tags || 'calendar,clock',
          'Priority': 'default'
        },
        body: JSON.stringify({
          event: 'turnos_updated',
          updated_at: new Date().toISOString(),
          turnos
        })
      });
    } catch (e) {
      console.warn('No se pudo publicar turnos en ntfy:', e.message);
    }
  }

  async function publishFichadorToNtfy(fichador) {
    try {
      await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
        method: 'POST',
        headers: {
          'Title': 'Fichador actualizado',
          'Tags': 'busts_in_silhouette,clock',
          'Priority': 'min'
        },
        body: JSON.stringify({
          event: 'fichador_updated',
          updated_at: new Date().toISOString(),
          fichador
        })
      });
    } catch (e) {
      console.warn('No se pudo publicar fichador en ntfy:', e.message);
    }
  }

  // Leer el último snapshot desde ntfy (historial) y actualizar caché en memoria
  async function readFromNtfy() {
    let latestSnapshot = null;
    let latestFichador = null;
    try {
      const ntfyRes = await fetch(`https://ntfy.sh/${NTFY_TOPIC}/json?poll=1&since=all`, {
        cache: 'no-store'
      });
      if (ntfyRes.ok) {
        const rawText = await ntfyRes.text();
        const lines = rawText.trim().split('\n');
        for (const line of lines) {
          if (!line) continue;
          try {
            const msgObj = JSON.parse(line);
            if (msgObj.message) {
              const payload = JSON.parse(msgObj.message);
              if (payload.event === 'turnos_updated' && Array.isArray(payload.turnos)) {
                latestSnapshot = payload.turnos.map(normalizeTurno).filter(Boolean);
              } else if (payload.event === 'fichador_updated' && payload.fichador) {
                latestFichador = payload.fichador;
              }
            }
          } catch (pErr) {
            // skip mensaje no parseable
          }
        }
      }
    } catch (pollErr) {
      console.warn('Error polling ntfy turnos:', pollErr.message);
    }
    if (latestSnapshot !== null) {
      serverlessMemoryTurnos = latestSnapshot;
    }
    if (latestFichador !== null) {
      serverlessMemoryFichador = {
        updatedAt: latestFichador.updatedAt || null,
        activeShifts: Array.isArray(latestFichador.activeShifts) ? latestFichador.activeShifts : [],
        recentShifts: Array.isArray(latestFichador.recentShifts) ? latestFichador.recentShifts : serverlessMemoryFichador.recentShifts
      };
    }
    return serverlessMemoryTurnos;
  }

  // ============ GET /api/turnos?month=YYYY-MM ============
  if (req.method === 'GET') {
    try {
      const all = await readFromNtfy();
      let filtered = all;
      let filteredRecent = serverlessMemoryFichador.recentShifts || [];
      if (month) {
        const m = String(month).trim();
        if (/^\d{4}-\d{2}$/.test(m)) {
          filtered = all.filter((t) => String(t.fecha || '').startsWith(m));
          filteredRecent = filteredRecent.filter((s) => String(s.fecha || '').startsWith(m));
        }
      }
      filtered.sort((a, b) =>
        (a.fecha || '').localeCompare(b.fecha) || (a.horaInicio || '').localeCompare(b.horaInicio)
      );
      return res.status(200).json({
        ok: true,
        turnos: filtered,
        fichador: {
          updatedAt: serverlessMemoryFichador.updatedAt,
          activeShifts: serverlessMemoryFichador.activeShifts || [],
          recentShifts: filteredRecent
        }
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  // ============ POST /api/turnos (crear/actualizar uno o lote, o snapshot fichador) ============
  if (req.method === 'POST') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ error: 'No autorizado. Se requiere x-caja-pin o x-kiosk-token.' });
    }
    try {
      const body = req.body || {};

      if (body.fichadorSnapshot && typeof body.fichadorSnapshot === 'object') {
        await readFromNtfy();
        const snap = body.fichadorSnapshot;
        const activeShifts = Array.isArray(snap.activeShifts) ? snap.activeShifts : [];
        const recentShifts = Array.isArray(snap.recentShifts) ? snap.recentShifts : (serverlessMemoryFichador.recentShifts || []);
        serverlessMemoryFichador = {
          updatedAt: snap.updatedAt || new Date().toISOString(),
          activeShifts,
          recentShifts
        };
        await publishFichadorToNtfy(serverlessMemoryFichador);
        return res.status(200).json({ ok: true, fichador: serverlessMemoryFichador });
      }

      const incoming = body.turnos ? [...body.turnos] : (body.turno ? [body.turno] : []);
      if (!incoming.length) {
        return res.status(400).json({ error: 'Se esperaba turno o turnos: [...]' });
      }
      const normalized = incoming.map(normalizeTurno).filter(Boolean);
      if (!normalized.length) {
        return res.status(400).json({ error: 'Ningún turno válido (se requieren id, fecha, empleadoId, empleadoNombre, horaInicio, horaFin).' });
      }

      // Cargar snapshot actual antes de hacer upsert (evita pisar datos en cold start)
      const existing = await readFromNtfy();
      const byId = new Map();
      existing.forEach((t) => byId.set(t.id, t));
      normalized.forEach((t) => byId.set(t.id, t));
      serverlessMemoryTurnos = Array.from(byId.values());

      await publishToNtfy(serverlessMemoryTurnos, '📅 Turnos del Mes actualizados', 'calendar,clock');

      return res.status(200).json({ ok: true, turnos: serverlessMemoryTurnos });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  // ============ DELETE /api/turnos?id=... ============
  if (req.method === 'DELETE') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ error: 'No autorizado. Se requiere x-caja-pin o x-kiosk-token.' });
    }
    const id = url.searchParams.get('id');
    if (!id) {
      return res.status(400).json({ error: 'Se requiere el parámetro id' });
    }
    try {
      const existing = await readFromNtfy();
      serverlessMemoryTurnos = existing.filter((t) => t.id !== id);
      await publishToNtfy(serverlessMemoryTurnos, '🗑️ Turno eliminado', 'wastebasket,clock');
      return res.status(200).json({ ok: true, id });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Método no permitido' });
}
