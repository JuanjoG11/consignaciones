import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Initialize Supabase client
export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * NOTA: He mantenido el nombre 'mockAuth' y 'mockDB' para que no tengas que 
 * cambiar nada en tus componentes (App.jsx, AuxiliarPanel, etc.), 
 * pero ahora por debajo están usando la base de datos REAL de Supabase.
 */

// ── Lista de auxiliares autorizados (login por cédula) ──────────────────────
export const AUXILIARES = [
  { cedula: '1023378066', nombre: 'ANDRES MATEO VILLALBA DIAZ', empresa: 'ALPINA' },
  { cedula: '1002730727', nombre: 'JHON WILSON GIRALDO CARVAJAL', empresa: 'ALPINA' },
  { cedula: '10138323',   nombre: 'ROVINSON TORRES RIVERA', empresa: 'ALPINA' },
  { cedula: '1088352440', nombre: 'JUAN ESTEBAN GALLEGO DIEZ', empresa: 'ALPINA' },
  { cedula: '1004545355', nombre: 'YEISON LEANDRO TABARES CALLE', empresa: 'ALPINA' },
  { cedula: '1099204769', nombre: 'MILTON GILMER OSORIO CALLE', empresa: 'ALPINA' },
  { cedula: '9910933',    nombre: 'ARBEY DE JESUS LARGO LARGO', empresa: 'ALPINA' },
  { cedula: '10033035',   nombre: 'CESAR AUGUSTO CASTILLO LONDOÑO', empresa: 'ALPINA' },
  { cedula: '1060652216', nombre: 'CRISTIAN CAMILO OSPINA PARRA', empresa: 'ALPINA' },
  { cedula: '1058821245', nombre: 'VICTOR ALFONSO PULGARIN MEJIA', empresa: 'ALPINA' },
  { cedula: '1112227774', nombre: 'CHRISTIAN DAVID CAICEDO MONTAÑO', empresa: 'ALPINA' },
  { cedula: '1112226698', nombre: 'JOSE ALEXANDER CONSTAIN PERLAZA', empresa: 'ALPINA' },
  { cedula: '18524020',   nombre: 'EDWIN MAURICIO GOMEZ GALINDO', empresa: 'ALPINA' },
  { cedula: '1053866136', nombre: 'ADRIAN FELIPE MARTINEZ ORTEGON', empresa: 'ALPINA' },
  { cedula: '1088253407', nombre: 'CARLOS ANDRES PINEDA CANO', empresa: 'ALPINA' },
  { cedula: '1087559558', nombre: 'JUAN ALEJANDRO FRANCO MARIN', empresa: 'ALPINA' },
  { cedula: '1112778308', nombre: 'LUIS CARLOS CADAVID RESTREPO', empresa: 'ALPINA' },
  { cedula: '1089933391', nombre: 'BRAHIAN STIVEN VALENCIA IGLESIAS', empresa: 'ALPINA' },
  { cedula: '1088249115', nombre: 'JOHN EDWAR ZAPATA ACEVEDO', empresa: 'ALPINA' },
  { cedula: '1004671619', nombre: 'BRANDON STEVEN GIL BAEZ', empresa: 'ALPINA' },
  { cedula: '1004778577', nombre: 'JUAN MANUEL DELGADO NARVAEZ', empresa: 'ALPINA' },
  { cedula: '1007783801', nombre: 'YEISON DAVID RENDON SOTO', empresa: 'ALPINA' },
  { cedula: '1088334475', nombre: 'SEBASTIAN VILLADA VELASQUEZ', empresa: 'ALPINA' },
  { cedula: '1127384755', nombre: 'CAMILO ANDRES CONTRERAS RIVAS', empresa: 'ALPINA' },
  { cedula: '1088308341', nombre: 'JUAN DAVID QUINTERO GRAJALES', empresa: 'ALPINA' },
  { cedula: '1123141444', nombre: 'CRISTIAN FABIAN CAMACHO MARTINEZ', empresa: 'ALPINA' },
  { cedula: '1038926903', nombre: 'DIORLAN ANTONIO MESA FLOREZ', empresa: 'ALPINA' },
  { cedula: '1038768016', nombre: 'ANDRES FELIPE RIOS CAICEDO', empresa: 'ALPINA' },
  { cedula: '1004669724', nombre: 'QUEBIN ANDRES LOTERO ZAPATA', empresa: 'ALPINA' },
  { cedula: '1004737907', nombre: 'SANTIAGO HENAO MORALES', empresa: 'ALPINA' },
  { cedula: '1093215191', nombre: 'JHON HENRY GARCIA PATIÑO', empresa: 'ALPINA' },
  { cedula: '1007605268', nombre: 'ANDRES CAMILO MUÑOZ CAICEDO', empresa: 'ALPINA' },
  { cedula: '1006128361', nombre: 'CAMILO LEANDRO GUECHE PEÑA', empresa: 'ALPINA' },
  { cedula: '10027683',   nombre: 'GERMAN GALVEZ CORTES', empresa: 'ALPINA' },
  { cedula: '18519474',   nombre: 'OSCAR MAURICIO RESTREPO MORENO', empresa: 'ALPINA' },
  { cedula: '1025880670', nombre: 'JOHAN STIVEN MUÑOZ RUIZ', empresa: 'ALPINA' },
  { cedula: '1088331177', nombre: 'MICHAEL STEVEN HENAO RODRIGUEZ', empresa: 'ALPINA' },
  { cedula: '1088331177', nombre: 'MICHAEL STEVEN HENAO RODRIGUEZ', empresa: 'TAT' },
  { cedula: '1002718622', nombre: 'JUAN CAMILO COCOMA OROZCO', empresa: 'ALPINA' },
  { cedula: '1064310724', nombre: 'JUAN JOSE CONTRERAS', empresa: 'ALPINA' },
  { cedula: '1064723579', nombre: 'CARLOS ALBERTO JIMENEZ JACOME', empresa: 'ALPINA' },
  { cedula: '1088361047', nombre: 'MARLON MOISES MURILLO RAMIREZ', empresa: 'ALPINA' },
  // Auxiliares TAT — solo Julian y Yudi permanecen en TAT; el resto pasó a ALPINA
  { cedula: '10275966',   nombre: 'LUIS FERNANDO LOPEZ MARIN', empresa: 'ALPINA' },
  { cedula: '75071571',   nombre: 'LUIS ALFONSO RIOS GONZALEZ', empresa: 'ALPINA' },
  { cedula: '42131453',   nombre: 'DIANA GARCIA', empresa: 'ALPINA' },
  { cedula: '42131453',   nombre: 'DIANA GARCIA', empresa: 'TAT' },
  { cedula: '42161511',   nombre: 'JUDY FRANCY BUITRAGO', empresa: 'TAT' },
  // Vendedoras TAT (tienen campo nombre_cliente al registrar)
  { cedula: '30415268',   nombre: 'MARIA CARMENZA GUAPACHA CASTAÑEDA', empresa: 'TAT' },
  { cedula: '42149772',   nombre: 'MARIA DEL PILAR ARANGO BLANDON', empresa: 'TAT' },
  { cedula: '1047467581', nombre: 'PAULA ANDREA RAMOS BORJA', empresa: 'TAT' },
  { cedula: '25181643',   nombre: 'YEIMY LUCIA HOLGUIN OSORIO', empresa: 'TAT' },
  { cedula: '79643219',   nombre: 'OMAR ALBERTO BERMUDEZ', empresa: 'TAT' },
  { cedula: '79643219',   nombre: 'OMAR ALBERTO BERMUDEZ', empresa: 'ALPINA' },
  // Vendedores Alpina / TYM (tienen campo nombre_cliente al registrar y van a Cartera TYM)
  { cedula: '41951273',   nombre: 'SANDRA MILENA CUBILLOS HENAO', empresa: 'ALPINA' },
  { cedula: '41941302',   nombre: 'AIDA LUZ PINZON', empresa: 'ALPINA' },
  { cedula: '1004965052', nombre: 'BIBIANA MONTOYA', empresa: 'ALPINA' },
  { cedula: '1112400353', nombre: 'KAREN JULIETH CARVAJAL RAMIREZ', empresa: 'ALPINA' },
  { cedula: '1002954362', nombre: 'BLADIMIR HOYOS', empresa: 'ALPINA' },
  { cedula: '24646047',   nombre: 'JENNI CARDENAS CARDONA', empresa: 'ALPINA' },
  { cedula: '1059698128', nombre: 'ELIANA MARCELA CALVO IGLESIAS', empresa: 'ALPINA' },
  { cedula: '1093212000', nombre: 'ANGIE PAOLA HERNANDEZ BAÑOL', empresa: 'ALPINA' },
  { cedula: '24397385',   nombre: 'NINI JOHANA FORONDA OSORIO', empresa: 'ALPINA' },
  { cedula: '1088004142', nombre: 'THANY YANINA ACOSTA ARIAS', empresa: 'ALPINA' },
  { cedula: '1053810420', nombre: 'YENNY MARCELA HENAO AGUDELO', empresa: 'ALPINA' },
  { cedula: '1094940114', nombre: 'LIZETH TATIANA PELAEZ NIETO', empresa: 'ALPINA' },
  { cedula: '1088253404', nombre: 'CAMILO ANDRES GUAPACHA GARCIA', empresa: 'ALPINA' },
  { cedula: '1193105349', nombre: 'MICHAEL CONTRERAS HURTADO', empresa: 'ALPINA' },
  { cedula: '1089097145', nombre: 'MANUEL ALEJANDRO RAMIREZ OVALLE', empresa: 'ALPINA' },
  { cedula: '1088305468', nombre: 'JULIAN DAVID RODRIGUEZ MONTOYA', empresa: 'TAT' },
  { cedula: '1088305468', nombre: 'JULIAN DAVID RODRIGUEZ MONTOYA', empresa: 'ALPINA' },
  { cedula: '901568117',  nombre: 'CAJA TAT', empresa: 'TAT' },
  { cedula: '1094956074', nombre: 'YERFREY FLORES ARROYAVE', empresa: 'ALPINA' },
  { cedula: '10030398',   nombre: 'JOHN RAUL GRAJALES CANO', empresa: 'ALPINA' },
  { cedula: '1004667097', nombre: 'JUAN GUILLERMO FERNANDEZ GIRALDO', empresa: 'ALPINA' },
  { cedula: '1055831421', nombre: 'SAMUEL ANDRES ARIAS ARCILA', empresa: 'ALPINA' },
  { cedula: '1004680120', nombre: 'VALENTINA GARCIA GOMEZ', empresa: 'ALPINA' },
  { cedula: '80433929',   nombre: 'LINO LOPEZ SIMONS', empresa: 'ALPINA' },
  { cedula: '30397740',   nombre: 'LUZ MARINA GUZMAN TORO', empresa: 'ALPINA' },
  { cedula: '1004670448', nombre: 'BRANDON ESTIVEN ALZATE GONZALEZ', empresa: 'ALPINA' },
  { cedula: '1076350176', nombre: 'DANIELA CASTIBLANCO RAMIREZ', empresa: 'ALPINA' },
  { cedula: '1060586518', nombre: 'NELLY YURANNY SALDARRIAGA CAÑAS', empresa: 'ALPINA' },
  { cedula: '75073568',   nombre: 'DANY ARCILA SALGADO', empresa: 'ALPINA' },
  { cedula: '1046982009', nombre: 'CRISTIAN MAURICIO RUIZ CANO', empresa: 'ALPINA' },
  { cedula: '1053849016', nombre: 'YHONY ALEXANDER LOPEZ', empresa: 'ALPINA' },
  { cedula: '1088025123', nombre: 'SEBASTIAN MILLAN', empresa: 'ALPINA' },
  { cedula: '1093220521', nombre: 'JUAN DIEGO FRANCO VERGARA', empresa: 'ALPINA' },
  { cedula: '18517128',   nombre: 'JHON FREDY MORENO', empresa: 'ALPINA' },
  { cedula: '1089382721', nombre: 'SEBASTIAN MONTES', empresa: 'ALPINA' },
  { cedula: '1007360457', nombre: 'DUVIER IVAN GALVIS VASQUEZ', empresa: 'ALPINA' },
  { cedula: '9726421',    nombre: 'ELKIN GARCIA', empresa: 'ALPINA' },
  { cedula: '1088825425', nombre: 'JUAN DAVID RICO', empresa: 'ALPINA' },
  { cedula: '1077087340', nombre: 'PABLO ELIECER RAMIREZ VARGAS', empresa: 'ALPINA' },
  { cedula: '1112776419', nombre: 'JAMMES ALBERTO RAMIREZ NIETO', empresa: 'ZENU' },
  { cedula: '1098724347', nombre: 'SEBASTIAN SALAZAR HENAO', empresa: 'ZENU' },
  { cedula: '1088037094', nombre: 'DANIEL FELIPE MURILLO GRANDA', empresa: 'ZENU' },
  { cedula: '1089601941', nombre: 'FELIPE MONTES RIVERA', empresa: 'ZENU' },
  { cedula: '9862197',    nombre: 'GUSTAVO ADOLFO MORALES TIRADO', empresa: 'ZENU' },
  { cedula: '1006296150', nombre: 'JHONATAN MENA GALLEGO', empresa: 'ZENU' },
  { cedula: '10005257',   nombre: 'OSCAR MAURICIO GUARUMO CLAVIJO', empresa: 'ZENU' },
  { cedula: '1004701171', nombre: 'JUAN SEBASTIAN TAMAYO PULGARIN', empresa: 'ZENU' },
  { cedula: '1088030902', nombre: 'JEAN MICHAEL ZULUAGA MORANTE', empresa: 'ZENU' },
  { cedula: '1004669887', nombre: 'CRISTIAN MAURICIO GIRALDO RAMIREZ', empresa: 'ALPINA' },
  { cedula: '1004776445', nombre: 'CRISTIAN MENDOZA', empresa: 'ZENU' },
  { cedula: '1088038370', nombre: 'MICHAEL HIGUITA', empresa: 'ZENU' },
  { cedula: '1087989805', nombre: 'BREINER ESTEBAN GRAJALES', empresa: 'ZENU' },
  // TYM registrado para ambas empresas
  { cedula: '900973932',  nombre: 'TYM', empresa: 'ALPINA' },
  { cedula: '900973932',  nombre: 'TYM', empresa: 'ZENU' },
];

export const mockAuth = {
  /**
   * signIn para Auxiliar: pasar { cedula } en lugar de email/password.
   * signIn para Cajera/Admin: pasar email + password normales.
   */
  signIn: async (email, password, cedula = null, empresa = null) => {
    // ── LOGIN AUXILIAR POR CÉDULA ────────────────────────────────────────────
    if (cedula) {
      const aux = AUXILIARES.find(a => a.cedula === cedula.trim() && (empresa ? a.empresa === empresa : true));
      if (!aux) {
        return { user: null, error: { message: 'Cédula no registrada en el sistema' } };
      }
      const user = {
        id: `aux_${aux.cedula}_${aux.empresa || 'GENERAL'}`,
        cedula: aux.cedula,
        role: 'auxiliar',
        full_name: aux.nombre,
        empresa: aux.empresa || 'GENERAL',
      };
      localStorage.setItem('consignaciones_user', JSON.stringify(user));
      return { user, error: null };
    }

    // ── LOGIN CAJERA / ADMIN POR EMAIL + CONTRASEÑA ──────────────────────────
    // Primero comprobamos una lista local de usuarios de producción (fallback)
    const productionUsers = [
      { id: 'cajera-eli',  email: 'eliana@consigcontrol.com',  role: 'cajera', full_name: 'Eliana (Alpina)',  pass: 'Alpina*2026E', empresa: 'ALPINA' },
      { id: 'cajera-nat',  email: 'nataly@consigcontrol.com',  role: 'cajera', full_name: 'Nataly (Alpina)',  pass: 'Alpina*2026N', empresa: 'ALPINA' },
      { id: 'cajera-cris', email: 'cristina@consigcontrol.com', role: 'cajera', full_name: 'Cristina (Zenu)',  pass: 'Zenu*2026C',   empresa: 'ZENU'   },
      { id: 'admin-1',     email: 'gerencia@consigcontrol.com', role: 'admin',  full_name: 'Dirección Operativa', pass: 'Control*2026G' },
      { id: 'admin-az',    email: 'admin@consigcontrol.com',    role: 'admin',  full_name: 'Admin Alpina+Zenu', pass: 'AdminAZ*2026' },
      { id: 'cajera-eli-zenu', email: 'eliana.zenu@consigcontrol.com', role: 'cajera', full_name: 'Eliana (Zenu)', pass: 'Zenu*2026E', empresa: 'ZENU' },
      { id: 'cajera-nat-zenu', email: 'nataly.zenu@consigcontrol.com', role: 'cajera', full_name: 'Nataly (Zenu)', pass: 'Zenu*2026N', empresa: 'ZENU' },
      { id: 'cajera-cris-alpina', email: 'cristina.alpina@consigcontrol.com', role: 'cajera', full_name: 'Cristina (Alpina)', pass: 'Alpina*2026C', empresa: 'ALPINA' },
      { id: 'cajera-daniel', email: 'daniel.tat@consigcontrol.com', role: 'cajera', full_name: 'Daniel (TAT)', pass: 'Tat*2026D', empresa: 'TAT' },
      { id: 'cajera-cristian-cenas', email: 'cristian.cenas@consigcontrol.com', role: 'cajera', full_name: 'Cristian (Cenas)', pass: 'Zenu*2026Cr', empresa: 'ZENU', bancos: ['Cenas'] },
      { id: 'cartera-diana-alpina', email: 'diana.alpina@consigcontrol.com', role: 'cartera', full_name: 'Diana Garcia (Cartera TYM)', pass: 'Alpina*2026Di', empresa: 'ALPINA' },
      { id: 'cartera-diana-tym',    email: 'diana.tym@consigcontrol.com',    role: 'cartera', full_name: 'Diana Garcia (Cartera TYM)', pass: 'Alpina*2026Di', empresa: 'ALPINA' },
      { id: 'cartera-diana-tat',   email: 'diana.tat@consigcontrol.com',    role: 'cartera', full_name: 'Diana Garcia (TAT)',    pass: 'Tat*2026Di',    empresa: 'TAT'   },
      { id: 'admin-tat', email: 'admin.tat@consigcontrol.com', role: 'admin', full_name: 'Admin TAT', pass: 'TatAdmin*2026', empresa: 'TAT' },
    ];

    const foundLocal = productionUsers.find(u => u.email === email && u.pass === password);
    if (foundLocal) {
      const { pass, ...userSession } = foundLocal;
      localStorage.setItem('consignaciones_user', JSON.stringify(userSession));
      return { user: userSession, error: null };
    }

    // Si no hay match local, intentamos login real solo si las vars están configuradas
    let data = null;
    let error = null;
    if (supabaseUrl && supabaseKey) {
      const res = await supabase.auth.signInWithPassword({ email, password });
      data = res.data;
      error = res.error;
    } else {
      error = { message: 'Supabase environment not configured' };
    }

    if (error) {
      return { user: null, error: { message: 'Credenciales inválidas' } };
    }

    const role = email.includes('admin') ? 'admin' : 'cajera';
    const user = {
      id: data.user.id,
      email: data.user.email,
      role,
      full_name: data.user.user_metadata?.full_name || email.split('@')[0],
    };

    localStorage.setItem('consignaciones_user', JSON.stringify(user));
    return { user, error: null };
  },

  signOut: async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('consignaciones_user');
    return { error: null };
  },

  getUser: () => {
    const userStr = localStorage.getItem('consignaciones_user');
    if (!userStr) return null;
    const user = JSON.parse(userStr);
    
    // Auto-reparar sesiones viejas de auxiliares sin empresa correcta
    if (user.role === 'auxiliar') {
      const aux = AUXILIARES.find(a => a.cedula === user.cedula && (user.empresa ? a.empresa === user.empresa : true));
      if (aux) {
        let needsUpdate = false;
        if (user.empresa !== aux.empresa) {
          user.empresa = aux.empresa || 'GENERAL';
          needsUpdate = true;
        }
        if (user.full_name !== aux.nombre) {
          user.full_name = aux.nombre;
          needsUpdate = true;
        }
        if (needsUpdate) {
          localStorage.setItem('consignaciones_user', JSON.stringify(user));
        }
      }
    }
    return user;
  },
};

export const mockDB = {
  // Circuit breaker: si la BD falla, bloquea nuevas queries por 30s para no saturarla más
  _dbDown: false,
  _dbDownUntil: 0,
  _markDbDown() {
    this._dbDown = true;
    this._dbDownUntil = Date.now() + 30000; // esperar 30s antes de reintentar
    console.warn('⚠️ BD marcada como caída — pausando queries por 30s');
  },
  _checkDbUp() {
    if (this._dbDown && Date.now() > this._dbDownUntil) {
      this._dbDown = false;
      console.info('✅ Reintentando conexión a BD...');
    }
    return !this._dbDown;
  },

  // OBTENER CONSIGNACIONES (REAL)
  // dateFrom / dateTo (strings 'YYYY-MM-DD') filtran en servidor para evitar timeouts.
  // Si no se pasan, trae el mes actual por defecto.
  // IMPORTANTE: para los registros en estado "Cuadrado" usamos fecha_cuadrado como su
  // fecha efectiva. Por eso, además de filtrar por created_at, hacemos una segunda
  // query que traiga los cuadrados cuya fecha_cuadrado caiga en el rango, incluso si
  // su created_at fue de un mes anterior. Sin esto, los cuadrados de un período
  // (p.ej. Zenú) que se crearon en un mes distinto al que se cuadraron NO aparecerían.
  getConsignaciones: async ({ dateFrom, dateTo } = {}) => {
    // Circuit breaker: si la BD está marcada como caída, no hacer la query
    if (!mockDB._checkDbUp()) {
      console.warn('BD en pausa por circuit breaker — saltando query');
      return [];
    }

    // Mes actual como fallback si no se especifica rango
    if (!dateFrom && !dateTo) {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const daysInMonth = new Date(year, now.getMonth() + 1, 0).getDate();
      dateFrom = `${year}-${month}-01`;
      dateTo   = `${year}-${month}-${String(daysInMonth).padStart(2, '0')}`;
    }

    const PAGE_SIZE = 1000;
    const SELECT_COLS = 'id,banco,valor,numero_comprobante,file_url,auxiliar_id,auxiliar_name,empresa,estado,motivo_rechazo,cajera_name,nombre_cliente,created_at,fecha_cuadrado';

    // Helper: trae todas las filas paginadas de una query ya configurada
    // (sin filtros de fecha aplicados todavía, se los pasa el llamador)
    const fetchAllPages = async (applyFilters) => {
      let acc = [];
      let from = 0;
      let keepGoing = true;
      while (keepGoing) {
        let q = supabase.from('consignaciones').select(SELECT_COLS).order('created_at', { ascending: false }).range(from, from + PAGE_SIZE - 1);
        q = applyFilters(q);
        const { data, error } = await q;
        if (error) {
          console.error("Error Supabase:", JSON.stringify(error));
          if (error.code === '57014' || error.message?.includes('timeout')) {
            mockDB._markDbDown();
          }
          return { data: acc, error: true };
        }
        acc = acc.concat(data);
        if (data.length < PAGE_SIZE) keepGoing = false;
        else from += PAGE_SIZE;
      }
      return { data: acc, error: false };
    };

    // Query 1: registros creados (created_at) en el rango.
    // Ampliamos 1 día en cada extremo para compensar UTC vs. Colombia (UTC-5):
    // un registro creado a las 8pm Colombia = día siguiente en UTC.
    const dateFromPadded = dateFrom ? (() => { const d = new Date(`${dateFrom}T00:00:00.000Z`); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().split('T')[0]; })() : dateFrom;
    const dateToPadded   = dateTo   ? (() => { const d = new Date(`${dateTo}T00:00:00.000Z`);   d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().split('T')[0]; })() : dateTo;

    const res1 = await fetchAllPages((q) => {
      if (dateFromPadded) q = q.gte('created_at', `${dateFromPadded}T00:00:00.000Z`);
      if (dateToPadded)   q = q.lte('created_at', `${dateToPadded}T23:59:59.999Z`);
      return q;
    });
    let allData = res1.data;

    // Query 2 (solo si hay rango completo): cuadrados por fecha_cuadrado,
    // que pudieron haberse creado en otro mes. También usamos el rango extendido.
    if (dateFrom && dateTo && !res1.error) {
      const res2 = await fetchAllPages((q) => {
        return q
          .eq('estado', 'Cuadrado')
          .gte('fecha_cuadrado', `${dateFromPadded}T00:00:00.000Z`)
          .lte('fecha_cuadrado', `${dateToPadded}T23:59:59.999Z`);
      });
      if (!res2.error && res2.data.length > 0) {
        // Deduplicar por id (un registro puede estar en ambas queries)
        const seen = new Set(allData.map(r => r.id));
        for (const row of res2.data) {
          if (!seen.has(row.id)) {
            allData.push(row);
            seen.add(row.id);
          }
        }
      }
    }

    // Re-ordenar por created_at descendente (la query 2 puede haber insertado fuera de orden)
    allData.sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''));

    // Mapeamos a fecha priorizando fecha_cuadrado si está en estado Cuadrado
    return allData.map(c => ({
      ...c,
      fecha: (c.estado === 'Cuadrado' && c.fecha_cuadrado) ? c.fecha_cuadrado : c.created_at
    }));
  },

  getConsignacionById: async (id) => {
    const { data, error } = await supabase
      .from('consignaciones')
      .select('id,banco,valor,numero_comprobante,file_url,auxiliar_id,auxiliar_name,empresa,estado,motivo_rechazo,cajera_name,nombre_cliente,numero_cuadre,created_at,fecha_cuadrado')
      .eq('id', id)
      .single();

    if (error) throw error;
    return {
      ...data,
      fecha: (data.estado === 'Cuadrado' && data.fecha_cuadrado) ? data.fecha_cuadrado : data.created_at
    };
  },

  // VERIFICAR DUPLICADOS
  // Solo bloquea si el número de comprobante ya existe en un registro activo
  // (estado distinto de 'Rechazado'). Usa ilike para comparación case-insensitive,
  // evitando falsos negativos por mayúsculas/minúsculas o espacios laterales.
  // El filtro de fecha limita el escaneo a los últimos 12 meses para reducir Disk IO;
  // comprobantes más antiguos se asumen ya conciliados y no bloquean el registro.
  checkDuplicate: async (numero_comprobante, excludeId = null) => {
    const numeroLimpio = String(numero_comprobante).trim();

    // Ventana de 12 meses hacia atrás
    const since = new Date();
    since.setFullYear(since.getFullYear() - 1);
    const sinceStr = since.toISOString().split('T')[0];

    let query = supabase
      .from('consignaciones')
      .select('id, numero_comprobante')
      .ilike('numero_comprobante', numeroLimpio)
      .neq('estado', 'Rechazado')
      .gte('created_at', `${sinceStr}T00:00:00.000Z`);

    if (excludeId) {
      query = query.neq('id', excludeId);
    }

    const { data, error } = await query.limit(1);

    if (error) throw error;
    return data && data.length > 0; // true = duplicado encontrado
  },

  // AGREGAR CONSIGNACIÓN (REAL)
  addConsignacion: async (formData) => {
    const { data, error } = await supabase
      .from('consignaciones')
      .insert([{
        banco: formData.banco,
        valor: formData.valor,
        numero_comprobante: String(formData.numero_comprobante).trim(),
        file_url: formData.file_url,
        auxiliar_id: formData.auxiliar_id,
        auxiliar_name: formData.auxiliar_name,
        empresa: formData.empresa || 'GENERAL',
        estado: 'Pendiente',
        ...(formData.nombre_cliente ? { nombre_cliente: formData.nombre_cliente } : {}),
      }])
      .select();

    // Código 23505 = unique_violation en PostgreSQL/Supabase
    if (error) {
      if (error.code === '23505') {
        const dupError = new Error(`El número de comprobante "${String(formData.numero_comprobante).trim()}" ya fue registrado.`);
        dupError.isDuplicate = true;
        throw dupError;
      }
      throw error;
    }
    return { data: data[0], error: null };
  },

  // ACTUALIZAR REGISTRO COMPLETO (EDITAR)
  updateConsignacion: async (id, updateData) => {
    // Limpiar el número de comprobante si viene en el update
    if (updateData.numero_comprobante !== undefined) {
      updateData.numero_comprobante = String(updateData.numero_comprobante).trim();
    }
    const { error } = await supabase
      .from('consignaciones')
      .update(updateData)
      .eq('id', id);

    if (error) {
      if (error.code === '23505') {
        const dupError = new Error(`El número de comprobante "${updateData.numero_comprobante}" ya fue registrado.`);
        dupError.isDuplicate = true;
        throw dupError;
      }
      throw error;
    }
    return { error: null };
  },

  // ACTUALIZAR ESTADO (REAL)
  updateConsignacionStatus: async (id, estado, motivo = null, cajera_id = null, cajera_name = null) => {
    const updateData = { estado };
    
    // Si se está validando, nos aseguramos de limpiar cualquier motivo de rechazo previo
    // y guardamos quién lo hizo
    if (estado === 'Validado') {
      updateData.motivo_rechazo = null;
      if (cajera_name) updateData.cajera_name = cajera_name;
    } else if (estado === 'Rechazado') {
      if (motivo) updateData.motivo_rechazo = motivo;
      if (cajera_name) updateData.cajera_name = cajera_name;
    } else if (estado === 'Cuadrado') {
      updateData.fecha_cuadrado = new Date().toISOString();
      if (cajera_name) updateData.cajera_name = cajera_name;
    }

    const { error } = await supabase
      .from('consignaciones')
      .update(updateData)
      .eq('id', id);

    if (error) throw error;
    return { error: null };
  },

  // ELIMINAR CONSIGNACIÓN (REAL)
  deleteConsignacion: async (id) => {
    const { error } = await supabase
      .from('consignaciones')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return { error: null };
  },

  // SUBIR ARCHIVO A STORAGE (REAL)
  uploadFile: async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('comprobantes')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('comprobantes')
      .getPublicUrl(filePath);

    return data.publicUrl;
  },

  // OBTENER URL FIRMADA para ver una imagen (válida 1 hora)
  // Úsala cuando el bucket NO es público o cuando el usuario no tiene sesión Supabase.
  getSignedUrl: async (fileUrl, expiresIn = 3600) => {
    if (!fileUrl) return null;
    // Extraer el path relativo dentro del bucket desde la URL pública
    // Formato típico: https://<project>.supabase.co/storage/v1/object/public/comprobantes/<path>
    const marker = '/object/public/comprobantes/';
    const markerSigned = '/object/sign/comprobantes/';
    let filePath = null;
    if (fileUrl.includes(marker)) {
      filePath = decodeURIComponent(fileUrl.split(marker)[1]);
    } else if (fileUrl.includes(markerSigned)) {
      // Ya es una signed URL, extraer el path antes del '?'
      filePath = decodeURIComponent(fileUrl.split(markerSigned)[1].split('?')[0]);
    }
    if (!filePath) return fileUrl; // no reconocemos el formato, devolver tal cual

    // Retry hasta 3 veces con backoff en caso de timeout de Storage
    const MAX_RETRIES = 3;
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      const { data, error } = await supabase.storage
        .from('comprobantes')
        .createSignedUrl(filePath, expiresIn);

      if (!error) return data.signedUrl;

      const isTimeout = error.message?.toLowerCase().includes('timeout') ||
                        error.statusCode === 544 || error.status === 544;

      if (isTimeout && attempt < MAX_RETRIES) {
        console.warn(`getSignedUrl timeout, reintento ${attempt}/${MAX_RETRIES}...`);
        await new Promise(r => setTimeout(r, attempt * 1000)); // 1s, 2s
        continue;
      }

      console.warn('getSignedUrl error:', error);
      return fileUrl; // fallback a la URL original
    }
    return fileUrl;
  },
};

// ── HISTORIAL DE VALIDACIONES ─────────────────────────────────────────────────
export const historialDB = {

  // Guardar resultado de una validación
  guardar: async ({ adminId, adminName, banco, periodoDesdePeriodo, periodoHasta, resultados }) => {
    if (!resultados || resultados.length === 0) return { error: 'Sin resultados' };

    const coinciden      = resultados.filter(r => r.estado === 'ok');
    const revisar        = resultados.filter(r => r.estado === 'valor_diferente');
    const noEncontrados  = resultados.filter(r => r.estado === 'no_encontrado');

    // Detalle comprimido: nombres cortos para ahorrar espacio en JSONB
    const detalle = resultados.map(r => ({
      f:    r.fecha || '',
      d:    r.descripcion || r.refDisplay || '',
      v:    r.valor,
      e:    r.estado === 'ok' ? 1 : r.estado === 'valor_diferente' ? 2 : 0,
      vr:   r.valorRegistrado ?? null,
      dif:  r.diferencia ?? null,
      aux:  r.registro?.auxiliar_name ?? null,
      bco:  r.registro?.banco ?? null,
      m:    r.metodo ?? null,
      comp: r.comprobante ?? null,
    }));

    const { data, error } = await supabase
      .from('historial_validaciones')
      .insert([{
        admin_id:             adminId,
        admin_name:           adminName,
        banco,
        periodo_desde:        periodoDesdePeriodo || null,
        periodo_hasta:        periodoHasta || null,
        total_movimientos:    resultados.length,
        total_coinciden:      coinciden.length,
        total_revisar:        revisar.length,
        total_no_encontrados: noEncontrados.length,
        suma_total:           resultados.reduce((a, r) => a + (r.valor || 0), 0),
        suma_coinciden:       coinciden.reduce((a, r) => a + (r.valor || 0), 0),
        detalle,
      }])
      .select('id')
      .single();

    if (error) { console.error('Error guardando validación:', error); return { error }; }
    return { id: data.id, error: null };
  },

  // Listar validaciones (sin detalle para no traer payloads grandes)
  listar: async ({ banco, limit = 100 } = {}) => {
    let q = supabase
      .from('historial_validaciones')
      .select('id, created_at, admin_name, banco, periodo_desde, periodo_hasta, total_movimientos, total_coinciden, total_revisar, total_no_encontrados, suma_total, suma_coinciden')
      .order('created_at', { ascending: false })
      .limit(limit);
    if (banco) q = q.eq('banco', banco);
    const { data, error } = await q;
    if (error) { console.error('Error cargando historial:', error); return []; }
    return data || [];
  },

  // Obtener detalle completo de una validación
  detalle: async (id) => {
    const { data, error } = await supabase
      .from('historial_validaciones')
      .select('*')
      .eq('id', id)
      .single();
    if (error) { console.error('Error cargando detalle:', error); return null; }
    return data;
  },
};
