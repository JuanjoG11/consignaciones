/**
 * fix_nombre_cliente.mjs
 * 
 * Cambia el nombre_cliente de la consignación con comprobante 393878
 * (valor $4.465.271, Davivienda 8703) de "DEL CAMPO" → "EL PROGRESO".
 * 
 * Uso: node fix_nombre_cliente.mjs
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://zlhbvmlylzxeovtkedws.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpsaGJ2bWx5bHp4ZW92dGtlZHdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NzM2OTYsImV4cCI6MjA5MjU0OTY5Nn0.59M2v9iJhcG4BA7NMxQzmIEY1rzSSDu3l1ChzPXa7ZM';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const NUMERO_COMPROBANTE = '393878';
const NUEVO_NOMBRE_CLIENTE = 'EL PROGRESO';

async function main() {
  console.log(`\n🔍 Buscando consignación con comprobante: ${NUMERO_COMPROBANTE}...\n`);

  // 1. Buscar el registro
  const { data: registros, error: errorBusqueda } = await supabase
    .from('consignaciones')
    .select('id, numero_comprobante, banco, valor, nombre_cliente, estado, auxiliar_name')
    .eq('numero_comprobante', NUMERO_COMPROBANTE);

  if (errorBusqueda) {
    console.error('❌ Error al buscar:', errorBusqueda.message);
    process.exit(1);
  }

  if (!registros || registros.length === 0) {
    console.error(`❌ No se encontró ninguna consignación con comprobante "${NUMERO_COMPROBANTE}".`);
    process.exit(1);
  }

  // Mostrar lo que se encontró
  console.log(`✅ Encontrado(s) ${registros.length} registro(s):\n`);
  registros.forEach(r => {
    console.log(`  ID:              ${r.id}`);
    console.log(`  Banco:           ${r.banco}`);
    console.log(`  Valor:           $${Number(r.valor).toLocaleString('es-CO')}`);
    console.log(`  Estado:          ${r.estado}`);
    console.log(`  Auxiliar:        ${r.auxiliar_name}`);
    console.log(`  nombre_cliente:  ${r.nombre_cliente ?? '(vacío)'}`);
    console.log('');
  });

  // Si hay más de uno, actualizar todos (caso raro, pero seguro)
  for (const registro of registros) {
    if (registro.nombre_cliente === NUEVO_NOMBRE_CLIENTE) {
      console.log(`⚠️  El registro ${registro.id} ya tiene nombre_cliente = "${NUEVO_NOMBRE_CLIENTE}". Sin cambios.`);
      continue;
    }

    console.log(`✏️  Actualizando registro ${registro.id}:`);
    console.log(`    "${registro.nombre_cliente ?? '(vacío)'}" → "${NUEVO_NOMBRE_CLIENTE}"`);

    const { error: errorUpdate } = await supabase
      .from('consignaciones')
      .update({ nombre_cliente: NUEVO_NOMBRE_CLIENTE })
      .eq('id', registro.id);

    if (errorUpdate) {
      console.error(`❌ Error al actualizar ${registro.id}:`, errorUpdate.message);
    } else {
      console.log(`✅ Actualizado correctamente.\n`);
    }
  }

  console.log('🎉 Proceso completado.\n');
}

main().catch(err => {
  console.error('Error inesperado:', err);
  process.exit(1);
});
