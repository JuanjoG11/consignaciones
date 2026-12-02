// Script para corregir fecha_cuadrado al 30 de noviembre
// Uso: node fix_fecha_cuadrado_nov30.mjs

const SUPABASE_URL = 'https://zlhbvmlylzxeovtkedws.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpsaGJ2bWx5bHp4ZW92dGtlZHdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NzM2OTYsImV4cCI6MjA5MjU0OTY5Nn0.59M2v9iJhcG4BA7NMxQzmIEY1rzSSDu3l1ChzPXa7ZM';

// Mapa comprobante → fecha_cuadrado corregida al día 30 (hora UTC conservada del original)
const CORRECCIONES = {
  '888135':    '2026-11-30T17:55:20.162+00:00',
  '0000005552':'2026-11-30T17:47:24.286+00:00',
  '00001314':  '2026-11-30T17:47:35.107+00:00',
  '3116855':   '2026-11-30T16:39:50.694+00:00',
  '2555922':   '2026-11-30T16:39:54.653+00:00',
  '2883088':   '2026-11-30T16:39:47.26+00:00',
  '002026':    '2026-11-30T16:39:52.63+00:00',
  '7434000':   '2026-11-30T16:31:40.52+00:00',
  '7885366':   '2026-11-30T16:32:07.444+00:00',
  '3273411':   '2026-11-30T16:31:38.177+00:00',
  '433881':    '2026-11-30T16:32:04.592+00:00',
  '160988':    '2026-11-30T16:31:35.884+00:00',
  '4387644':   '2026-11-30T16:32:02.016+00:00',
  '519733':    '2026-11-30T16:31:33.64+00:00',
  '6786099':   '2026-11-30T16:31:46.727+00:00',
  '074210833': '2026-11-30T16:31:31.413+00:00',
  '105274455': '2026-11-30T16:31:44.278+00:00',
  '1871811':   '2026-11-30T16:31:29.27+00:00',
  '143928566': '2026-11-30T16:31:42.585+00:00',
  '13365':     '2026-11-30T14:15:58.305+00:00',
};

const headers = {
  'apikey':        SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type':  'application/json',
  'Prefer':        'return=minimal',
};

let ok = 0;
let errores = [];

for (const [comp, fechaNueva] of Object.entries(CORRECCIONES)) {
  const uri = `${SUPABASE_URL}/rest/v1/consignaciones?numero_comprobante=eq.${encodeURIComponent(comp)}`;
  try {
    const res = await fetch(uri, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ fecha_cuadrado: fechaNueva }),
    });
    if (res.status === 204) {
      console.log(`✅  ${comp}  →  ${fechaNueva}`);
      ok++;
    } else {
      const txt = await res.text();
      errores.push(`⚠️  ${comp}  status ${res.status}: ${txt}`);
    }
  } catch (e) {
    errores.push(`❌  ${comp}  error: ${e.message}`);
  }
}

console.log(`\n=== ${ok}/20 registros actualizados ===`);
if (errores.length) {
  console.log('\n=== ERRORES ===');
  errores.forEach(e => console.log(e));
} else {
  console.log('Sin errores.');
}
