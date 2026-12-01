import React, { useState, useEffect, useMemo } from 'react';
import { Search, CheckCircle, XCircle, Eye, X, Clock, SlidersHorizontal, CalendarDays } from 'lucide-react';
import { supabase, mockDB } from '../lib/supabase';
import { format, startOfWeek, endOfWeek, addWeeks, subWeeks, getISOWeek } from 'date-fns';
import { es } from 'date-fns/locale';

// ── Utilidad: genera lista de semanas (lunes→domingo) hacia atrás desde hoy ──
function buildWeekOptions(count = 8) {
  const weeks = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const ref   = subWeeks(today, i);
    const start = startOfWeek(ref, { weekStartsOn: 1 }); // lunes
    const end   = endOfWeek(ref,   { weekStartsOn: 1 }); // domingo
    const label = `Semana ${getISOWeek(start)} · ${format(start, 'd MMM', { locale: es })} – ${format(end, 'd MMM', { locale: es })}`;
    weeks.push({
      value: `${format(start, 'yyyy-MM-dd')}|${format(end, 'yyyy-MM-dd')}`,
      label,
      start: format(start, 'yyyy-MM-dd'),
      end:   format(end,   'yyyy-MM-dd'),
    });
  }
  return weeks;
}
import toast from 'react-hot-toast';

const WEEK_OPTIONS = buildWeekOptions(12);

const BANCO_COLORS = {
  'Bancolombia 6061':      { color: '#ffd166', bg: 'rgba(255,209,102,0.15)', emoji: '🟡' },
  'Davivienda 8703':       { color: '#ff4d6d', bg: 'rgba(255,77,109,0.15)',  emoji: '🔴' },
  'Alpina Agrario':        { color: '#4f8eff', bg: 'rgba(79,142,255,0.15)',  emoji: '🌾' },
  'Alpina Davivienda':     { color: '#60b8ff', bg: 'rgba(96,184,255,0.15)',  emoji: '🏦' },
  'Alpina Bancolombia':    { color: '#ffd166', bg: 'rgba(255,209,102,0.12)', emoji: '🏧' },
  'Buzón':                 { color: '#00e5a0', bg: 'rgba(0,229,160,0.15)',   emoji: '📬' },
  'Servicios Nutresa Cárnicos': { color: '#9b5cff', bg: 'rgba(155,92,255,0.15)', emoji: '🥩' },
  'Cenas':                 { color: '#ff6b6b', bg: 'rgba(255,107,107,0.15)', emoji: '🍽️' },
  'Gasto':                 { color: '#ff9f1c', bg: 'rgba(255,159,28,0.15)',  emoji: '💸' },
  'Retención':             { color: '#94a3b8', bg: 'rgba(148,163,184,0.15)', emoji: '📄' },
  // TAT banks
  'Bancolombia TAT 4247':  { color: '#ffd166', bg: 'rgba(255,209,102,0.15)', emoji: '🟡' },
  'DAVIVIENDA TAT 8283':   { color: '#ff4d6d', bg: 'rgba(255,77,109,0.15)',  emoji: '🔴' },
  'Buzon Atlas':           { color: '#00e5a0', bg: 'rgba(0,229,160,0.15)',   emoji: '📬' },
};

const ESTADOS = ['Pendiente', 'Validado', 'Cuadrado', 'Rechazado'];
const BANCOS_FULL = ['Bancolombia 6061', 'Davivienda 8703', 'Bancolombia TAT 4247', 'DAVIVIENDA TAT 8283', 'Alpina Agrario', 'Alpina Davivienda', 'Alpina Bancolombia', 'Buzón', 'Buzon Atlas', 'Servicios Nutresa Cárnicos', 'Cenas', 'Gasto', 'Retención'];

const CajeraPanel = ({ user }) => {
  const [consignaciones, setConsignaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bancoFilter, setBancoFilter]   = useState('');
  const [estadoFilter, setEstadoFilter] = useState('');
  const [search, setSearch]             = useState('');
  const [dateRange, setDateRange] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const daysInMonth = new Date(year, now.getMonth() + 1, 0).getDate();
    return { start: `${year}-${month}-01`, end: `${year}-${month}-${daysInMonth}` };
  });
  const [empresaFilter, setEmpresaFilter] = useState('');
  const [selected, setSelected]         = useState(null);
  const [signedUrl, setSignedUrl]       = useState(null);
  const [showFilters, setShowFilters]   = useState(false);
  const [prevPendientes, setPrevPendientes] = useState(0);
  // Semana seleccionada: 'custom' = usa dateRange manual, '' = sin filtro semana
  const [weekFilter, setWeekFilter]     = useState('');

  // DEBUG: inspeccionar estado crudo cuando se selecciona una consignación
  useEffect(() => {
    if (selected) {
      try {
        console.log('DEBUG selected.estado raw:', selected.estado, 'typeof:', typeof selected.estado, 'repr:', JSON.stringify(selected.estado));
      } catch (e) {
        console.log('DEBUG selected.estado (stringify failed)', selected.estado);
      }
    }
  }, [selected]);

  // Generar signed URL cada vez que se selecciona una consignación
  useEffect(() => {
    if (!selected?.file_url) {
      setSignedUrl(null);
      return;
    }
    setSignedUrl(null); // limpiar mientras carga
    const loadUrl = async () => {
      // Intentar hasta 4 veces con backoff progresivo
      for (let attempt = 1; attempt <= 4; attempt++) {
        const url = await mockDB.getSignedUrl(selected.file_url);
        if (url) { setSignedUrl(url); return; }
        if (attempt < 4) await new Promise(r => setTimeout(r, attempt * 1500));
      }
      // Si todo falla, usar la URL original como último recurso
      setSignedUrl(selected.file_url);
    };
    loadUrl();
  }, [selected?.id]);

  const [rejectModal, setRejectModal] = useState({ open: false, id: null, motivo: '' });

  const fetch = async (silent = false) => {
    if (!silent) setLoading(true);
    const data = await mockDB.getConsignaciones({ dateFrom: dateRange.start, dateTo: dateRange.end });
    if (data && data.length > 0) setConsignaciones(data);
    if (!silent) setLoading(false);
  };

  // Bancos visibles según la empresa del usuario
  const visibleBancos = (() => {
    // Si el cajero tiene lista de bancos restringidos, usar solo esos
    if (user.bancos && user.bancos.length > 0) return user.bancos;

    if (!user || !user.empresa) return BANCOS_FULL.filter(b => !String(b).toLowerCase().includes('tat'));
    const company = String(user.empresa).toUpperCase();
    if (company === 'TAT') {
      // Mostrar solo bancos TAT para usuarios TAT
      return BANCOS_FULL.filter(b => String(b).toLowerCase().includes('tat'));
    }
    let list = BANCOS_FULL.slice();
    // Ocultar bancos TAT a quienes no son TAT
    list = list.filter(b => !String(b).toLowerCase().includes('tat'));
    // Ocultar 'Servicios Nutresa Cárnicos' y 'Cenas' a ALPINA
    if (company === 'ALPINA') {
      list = list.filter(b => !String(b).toLowerCase().includes('nutresa'));
      list = list.filter(b => !String(b).toLowerCase().includes('cenas'));
    }
    // Ocultar cuentas Alpina a ZENU
    if (company === 'ZENU') list = list.filter(b => !String(b).toLowerCase().includes('alpina'));
    return list;
  })();



  useEffect(() => {
    fetch();

    // SUSCRIPCIÓN REALTIME — actualiza estado local sin re-fetch para UPDATE/DELETE.
    // Solo hace un fetch completo en INSERT (necesita traer el registro nuevo completo)
    // y como respaldo cada 5 minutos por si Realtime falla.
    const iv = setInterval(() => fetch(true), 300000); // respaldo cada 5 min

    const channel = supabase
      .channel('consignaciones_changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'consignaciones' },
        (payload) => {
          fetch(true); // INSERT siempre requiere fetch para tener el registro completo
          const newItem = payload.new;
          if (user.empresa && newItem.empresa === user.empresa) {
            toast('🔔 Nueva consignación entrante', { icon: '🆕' });
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'consignaciones' },
        (payload) => {
          // Actualizar solo el registro cambiado en el estado local — sin query adicional
          setConsignaciones(prev => prev.map(c =>
            c.id === payload.new.id
              ? { ...c, ...payload.new, fecha: (payload.new.estado === 'Cuadrado' && payload.new.fecha_cuadrado) ? payload.new.fecha_cuadrado : payload.new.created_at }
              : c
          ));
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'consignaciones' },
        (payload) => {
          setConsignaciones(prev => prev.filter(c => c.id !== payload.old.id));
        }
      )
      .subscribe();

    return () => {
      clearInterval(iv);
      supabase.removeChannel(channel);
    };
  }, [user.empresa, dateRange.start, dateRange.end]);

  const handleAction = async (id, estado, motivoParam = null) => {
    let motivo = null;
    if (estado === 'Rechazado') {
      if (motivoParam) {
        motivo = motivoParam;
      } else {
        try {
          motivo = prompt('Motivo del rechazo:');
        } catch (err) {
          // prompt not supported in this environment -> open internal modal
          setRejectModal({ open: true, id, motivo: '' });
          return;
        }
        if (!motivo) return;
      }
    }
    const tid = toast.loading('Verificando estado...');
    try {
      // 1. Verificar si alguien ya tomó acción mientras el modal estaba abierto
      const latest = await mockDB.getConsignacionById(id);
      
      // Permitir cualquier transición siempre y cuando el estado sea diferente
      const isTransitionValid = latest.estado !== estado;

      if (!isTransitionValid) {
        toast.error(`Esta consignación ya tiene el estado ${latest.estado.toLowerCase()} por ${latest.cajera_name || 'otra persona'}.`, { id: tid });
        fetch(true);
        setSelected(null);
        return;
      }

      toast.loading('Actualizando...', { id: tid });
      await mockDB.updateConsignacionStatus(id, estado, motivo, user.id, user.full_name);
      toast.success(estado === 'Validado' ? '✅ Aprobada' : estado === 'Cuadrado' ? '✅ Cuadrada' : '❌ Rechazada', { id: tid });
      fetch(true);
      setSelected(null);
    } catch (e) { 
      toast.error('Error al actualizar', { id: tid }); 
      console.error(e);
    }
  };

  const confirmReject = async () => {
    if (!rejectModal.id) return;
    const motivo = String(rejectModal.motivo || '').trim();
    if (!motivo) {
      toast.error('Ingrese el motivo del rechazo');
      return;
    }
    setRejectModal(prev => ({ ...prev, open: false }));
    await handleAction(rejectModal.id, 'Rechazado', motivo);
    setRejectModal({ open: false, id: null, motivo: '' });
  };
  const filtered = consignaciones
  .filter(c => user.empresa ? c.empresa === user.empresa : true)
  // Si el cajero tiene bancos restringidos, solo muestra esos bancos
  .filter(c => (user.bancos && user.bancos.length > 0) ? user.bancos.includes(c.banco) : true)
  .filter(c => {
    const okBanco = bancoFilter ? c.banco === bancoFilter : true;
    const est = String(c.estado || '').trim().toLowerCase();
    let okEstado;
    if (estadoFilter) {
      // Apply selected state filter regardless of search input
      okEstado = est === String(estadoFilter).trim().toLowerCase();
    } else if (user && user.role === 'cajera') {
      // Cajera view without a specific filter includes all four states
      okEstado = ['pendiente', 'validado', 'cuadrado', 'rechazado'].includes(est);
    } else {
      okEstado = true;
    }
    const searchLower = search.toLowerCase();
    const okSearch = search ? (
      c.auxiliar_name.toLowerCase().includes(searchLower) ||
      c.numero_comprobante.includes(search) ||
      String(c.valor).includes(search.replace(/[.,\s]/g, ''))
    ) : true;
    const cDateStr = c.fecha.split('T')[0];
    const okStart = dateRange.start ? cDateStr >= dateRange.start : true;
    const okEnd = dateRange.end ? cDateStr <= dateRange.end : true;
    const okEmpresa = empresaFilter ? c.empresa === empresaFilter : true;
    return okBanco && okEstado && okSearch && okStart && okEnd && okEmpresa;
  });

  function okEndFunc(cDate, end) {
    if (!end) return true;
    const eDate = new Date(end);
    eDate.setHours(23, 59, 59, 999);
    return cDate <= eDate;
  }

  const companyConsignaciones = consignaciones
    .filter(c => user.empresa ? c.empresa === user.empresa : true)
    .filter(c => (user.bancos && user.bancos.length > 0) ? user.bancos.includes(c.banco) : true);
  const pendientes = companyConsignaciones.filter(c => String(c.estado || '').trim().toLowerCase() === 'pendiente').length;
  const validadasPorCuadrar = companyConsignaciones.filter(c => String(c.estado || '').trim().toLowerCase() === 'validado').length;
  const cuadradas = companyConsignaciones.filter(c => String(c.estado || '').trim().toLowerCase() === 'cuadrado').length;

  // Handler: al elegir semana ajusta el dateRange para que fetch traiga esos días
  const handleWeekChange = (value) => {
    setWeekFilter(value);
    if (!value) return; // sin semana = deja el rango como está
    const opt = WEEK_OPTIONS.find(w => w.value === value);
    if (opt) setDateRange({ start: opt.start, end: opt.end });
  };

  // Resumen de la semana activa (sobre los datos ya cargados = filtered por empresa)
  const weekSummary = useMemo(() => {
    // Determinar el rango efectivo de la semana activa
    let rangeStart = dateRange.start;
    let rangeEnd   = dateRange.end;
    if (weekFilter) {
      const opt = WEEK_OPTIONS.find(w => w.value === weekFilter);
      if (opt) { rangeStart = opt.start; rangeEnd = opt.end; }
    }

    const inRange = companyConsignaciones.filter(c => {
      const d = c.fecha.split('T')[0];
      return (!rangeStart || d >= rangeStart) && (!rangeEnd || d <= rangeEnd);
    });

    const est = (c, e) => String(c.estado || '').trim().toLowerCase() === e;
    const cuadradas_s  = inRange.filter(c => est(c, 'cuadrado')).length;
    const rechazadas_s = inRange.filter(c => est(c, 'rechazado')).length;
    const pendientes_s = inRange.filter(c => est(c, 'pendiente')).length;
    const validadas_s  = inRange.filter(c => est(c, 'validado')).length;
    const total        = inRange.length;

    const valorCuadrado = inRange
      .filter(c => est(c, 'cuadrado'))
      .reduce((sum, c) => sum + Number(c.valor || 0), 0);

    return { cuadradas_s, rechazadas_s, pendientes_s, validadas_s, total, valorCuadrado };
  }, [consignaciones, dateRange, weekFilter, user.empresa]);

  const money = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);

  const badgeClass = (e) => {
    const v = String(e || '').trim().toLowerCase();
    return v === 'pendiente' ? 'badge-pending' : v === 'validado' ? 'badge-validated' : v === 'cuadrado' ? 'badge-squared' : 'badge-rejected';
  };

  const renderActionButtons = (isMobile = false) => {
    const pad = isMobile ? '0.75rem' : '1rem';
    
    const selState = String(selected.estado || '').trim().toLowerCase();
    if (selState === 'pendiente') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: isMobile ? '0.75rem' : '1rem' }}>
          <button className="btn btn-danger" onClick={() => handleAction(selected.id, 'Rechazado')} style={{ padding: pad }}>
            <XCircle size={18} /> Rechazar
          </button>
          <button className="btn btn-success" onClick={() => handleAction(selected.id, 'Validado')} style={{ padding: pad }}>
            <CheckCircle size={18} /> Validar y Aprobar
          </button>
        </div>
      );
    }
    
    if (selState === 'validado') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: isMobile ? '0.75rem' : '1rem' }}>
          <button className="btn btn-danger" onClick={() => handleAction(selected.id, 'Rechazado')} style={{ padding: pad }}>
            <XCircle size={18} /> Rechazar
          </button>
          <button className="btn btn-primary" onClick={() => handleAction(selected.id, 'Cuadrado')} style={{ padding: pad, background: 'var(--gradient-success)', color: '#00120d', boxShadow: 'var(--shadow-glow-green)' }}>
            <CheckCircle size={18} /> Cuadrar Consignación
          </button>
        </div>
      );
    }
    
    if (selState === 'rechazado') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: isMobile ? '0.75rem' : '1rem' }}>
          <button className="btn btn-success" onClick={() => handleAction(selected.id, 'Validado')} style={{ padding: pad }}>
            <CheckCircle size={18} /> Corregir y Validar
          </button>
        </div>
      );
    }
    
    if (selState === 'cuadrado') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: pad, background: 'rgba(0, 229, 160, 0.08)', border: '1px solid var(--neon-green)', borderRadius: 'var(--radius-sm)', color: 'var(--neon-green)', fontWeight: 700, fontSize: '0.85rem', gap: '0.5rem' }}>
          <CheckCircle size={16} /> Consignación cuadrada y conciliada
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="page animate-in">
      {/* ── Selector de Semana ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
        <CalendarDays size={16} style={{ color: 'var(--neon-blue)', flexShrink: 0 }} />
        <select
          className="form-control"
          style={{ flex: 1, fontSize: '0.8rem', padding: '0.5rem 0.75rem' }}
          value={weekFilter}
          onChange={e => handleWeekChange(e.target.value)}
        >
          <option value="">— Seleccionar semana —</option>
          {WEEK_OPTIONS.map(w => (
            <option key={w.value} value={w.value}>{w.label}</option>
          ))}
        </select>
        {weekFilter && (
          <button
            className="btn btn-ghost btn-icon"
            style={{ flexShrink: 0 }}
            title="Limpiar semana"
            onClick={() => {
              setWeekFilter('');
              // Restaurar al mes actual
              const now = new Date();
              const year = now.getFullYear();
              const month = String(now.getMonth() + 1).padStart(2, '0');
              const days  = new Date(year, now.getMonth() + 1, 0).getDate();
              setDateRange({ start: `${year}-${month}-01`, end: `${year}-${month}-${days}` });
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* ── Resumen semanal ── */}
      {(weekFilter || (dateRange.start && dateRange.end)) && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0.6rem',
          marginBottom: '1rem',
        }}>
          {/* Cuadradas */}
          <div className="card" style={{ padding: '0.85rem', background: 'rgba(0,229,160,0.07)', border: '1px solid rgba(0,229,160,0.25)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-green)', lineHeight: 1 }}>{weekSummary.cuadradas_s}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.25rem', textTransform: 'uppercase', fontWeight: 700 }}>Cuadradas</div>
          </div>
          {/* Validadas */}
          <div className="card" style={{ padding: '0.85rem', background: 'rgba(79,142,255,0.07)', border: '1px solid rgba(79,142,255,0.25)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-blue)', lineHeight: 1 }}>{weekSummary.validadas_s}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.25rem', textTransform: 'uppercase', fontWeight: 700 }}>Validadas</div>
          </div>
          {/* Rechazadas */}
          <div className="card" style={{ padding: '0.85rem', background: 'rgba(255,77,109,0.07)', border: '1px solid rgba(255,77,109,0.25)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-red)', lineHeight: 1 }}>{weekSummary.rechazadas_s}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.25rem', textTransform: 'uppercase', fontWeight: 700 }}>Rechazadas</div>
          </div>
          {/* Pendientes */}
          <div className="card" style={{ padding: '0.85rem', background: 'rgba(255,209,102,0.07)', border: '1px solid rgba(255,209,102,0.25)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-yellow, #ffd166)', lineHeight: 1 }}>{weekSummary.pendientes_s}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.25rem', textTransform: 'uppercase', fontWeight: 700 }}>Pendientes</div>
          </div>
          {/* Total */}
          <div className="card" style={{ padding: '0.85rem', background: 'rgba(148,163,184,0.07)', border: '1px solid rgba(148,163,184,0.25)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-1)', lineHeight: 1 }}>{weekSummary.total}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.25rem', textTransform: 'uppercase', fontWeight: 700 }}>Total</div>
          </div>
        </div>
      )}
      {/* Monto cuadrado de la semana */}
      {weekSummary.cuadradas_s > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(0,229,160,0.05)', border: '1px solid rgba(0,229,160,0.2)',
          borderRadius: 'var(--radius-sm)', padding: '0.6rem 1rem', marginBottom: '1rem',
          fontSize: '0.8rem',
        }}>
          <span style={{ color: 'var(--text-2)' }}>💰 Total cuadrado en el período</span>
          <span style={{ fontWeight: 800, color: 'var(--neon-green)' }}>{money(weekSummary.valorCuadrado)}</span>
        </div>
      )}

      {/* Search + Filter toggle */}
      <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0 0.5rem' }}>
        <div className="search-wrap" style={{ flex: 1, margin: 0 }}>
          <Search size={15} className="search-icon" />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Buscar auxiliar, comprobante o valor..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button
          className={`btn btn-ghost btn-icon`}
          onClick={() => setShowFilters(v => !v)}
          style={{ flexShrink: 0, ...(showFilters ? { background: 'rgba(79,142,255,0.15)', borderColor: 'var(--neon-blue)', color: 'var(--neon-blue)' } : {}) }}
        >
          <SlidersHorizontal size={17} />
        </button>
      </div>

      {/* Chips estado */}
      <div className="chip-row">
        <button className={`chip ${estadoFilter === '' ? 'active' : ''}`} onClick={() => setEstadoFilter('')}>Todos</button>
        {ESTADOS.map(e => (
          <button key={e} className={`chip ${estadoFilter === e ? 'active' : ''}`} onClick={() => setEstadoFilter(e)}>{e}</button>
        ))}
      </div>

      {/* Banco filters (collapsible) */}
      {showFilters && (
        <div className="card animate-in" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {/* Fechas */}
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.7rem' }}>Desde</label>
              <input 
                type="date" 
                className="form-control" 
                value={dateRange.start} 
                onChange={e => { setWeekFilter(''); setDateRange(prev => ({ ...prev, start: e.target.value })); }} 
              />
            </div>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.7rem' }}>Hasta</label>
              <input 
                type="date" 
                className="form-control" 
                value={dateRange.end} 
                onChange={e => { setWeekFilter(''); setDateRange(prev => ({ ...prev, end: e.target.value })); }} 
              />
            </div>
            {/* Bancos */}
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.7rem' }}>Banco</label>
              <select 
                className="form-control" 
                value={bancoFilter} 
                onChange={e => setBancoFilter(e.target.value)}
              >
                <option value="">Todos los bancos</option>
                {visibleBancos.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            {/* Empresa */}
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.7rem' }}>Empresa</label>
              <select 
                className="form-control" 
                value={empresaFilter} 
                onChange={e => setEmpresaFilter(e.target.value)}
              >
                <option value="">Todas</option>
                <option value="ALPINA">ALPINA</option>
                <option value="ZENU">ZENU</option>
                <option value="GENERAL">GENERAL</option>
              </select>
            </div>
            {/* Reset */}
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button 
                className="btn btn-ghost w-full" 
                style={{ fontSize: '0.75rem' }}
                onClick={() => {
                  setBancoFilter('');
                  setDateRange({ start: '', end: '' });
                  setSearch('');
                  setEmpresaFilter('');
                  setWeekFilter('');
                }}
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        </div>
      )}

        {/* Internal Reject Modal (fallback when prompt() unsupported) */}
        {rejectModal.open && (
          <div className="modal-overlay" onClick={() => setRejectModal({ open: false, id: null, motivo: '' })}>
            <div className="modal-sheet" onClick={e => e.stopPropagation()} style={{ maxWidth: 560 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.1rem' }}>Motivo del rechazo</h2>
                <button className="btn btn-ghost btn-icon" onClick={() => setRejectModal({ open: false, id: null, motivo: '' })}><X size={20} /></button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <textarea value={rejectModal.motivo} onChange={e => setRejectModal(prev => ({ ...prev, motivo: e.target.value }))} placeholder="Describe el motivo del rechazo" style={{ width: '100%', minHeight: 120, padding: '0.75rem' }} />
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  <button className="btn btn-ghost" onClick={() => setRejectModal({ open: false, id: null, motivo: '' })}>Cancelar</button>
                  <button className="btn btn-danger" onClick={confirmReject}>Confirmar Rechazo</button>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Split Layout container */}
      <div className="cajera-split-layout">
        {/* Left Column: List */}
        <div className="cajera-list-pane">
          <div className="card" style={{ height: '100%', overflowY: 'auto' }}>
            {loading && consignaciones.length === 0 ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                <div className="spinner" />
              </div>
            ) : filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-2)' }}>
                <Clock size={32} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
                <p>Sin resultados</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0', borderTop: '1px solid var(--border)' }}>
              {filtered.map(c => {
                const bc = BANCO_COLORS[c.banco] || BANCO_COLORS['No Aplica'];
                const isActive = selected?.id === c.id;
                return (
                  <div 
                    key={c.id} 
                    className={`consign-item ${isActive ? 'active-item' : ''}`} 
                    onClick={() => setSelected(c)}
                    style={{ borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)', padding: '0.75rem', ...(isActive ? { background: 'rgba(99,102,241,0.08)', borderLeft: '3px solid var(--neon-purple)' } : {}) }}
                  >
                    <div className="consign-icon" style={{ background: bc.bg }}>
                      <span style={{ fontSize: '1.2rem' }}>{bc.emoji}</span>
                    </div>
                    <div className="consign-info">
                      <div className="consign-name">{c.auxiliar_name}</div>
                      <div className="consign-meta">{c.banco} · #{c.numero_comprobante}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                      <span className="consign-amount">{money(c.valor)}</span>
                      <div style={{ display: 'flex', gap: '0.3rem' }}>
                        <span style={{ fontSize: '0.6rem', padding: '2px 6px', borderRadius: '4px', background: c.empresa === 'ALPINA' ? 'rgba(79,142,255,0.15)' : 'rgba(255,159,28,0.15)', color: c.empresa === 'ALPINA' ? 'var(--neon-blue)' : 'var(--neon-orange)', fontWeight: 800 }}>{c.empresa || 'GEN'}</span>
                        <span className={`badge ${badgeClass(c.estado)}`}>{c.estado}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Detail (Only visible on PC when something is selected) */}
        <div className={`cajera-detail-pane ${selected ? 'visible' : ''}`}>
          {selected ? (
            <div className="card" style={{ padding: '2rem', height: '100%', overflowY: 'auto' }}>
              <div style={{ marginBottom: '1.25rem' }}>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{selected.auxiliar_name}</h1>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span className={`badge ${badgeClass(selected.estado)}`} style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>{selected.estado}</span>
                  <span style={{ color: 'var(--text-3)', fontSize: '0.85rem' }}>{format(new Date(selected.fecha), "d 'de' MMMM yyyy, h:mm a", { locale: es })}</span>
                </div>
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '2px' }}>Valor total</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-blue)', margin: 0 }}>{money(selected.valor)}</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                {/* Imagen primero, grande */}
                <div>
                  <h3 style={{ fontSize: '0.75rem', color: 'var(--text-2)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Evidencia del Comprobante</h3>
                  {selected.file_url ? (
                    selected.file_url.includes('pdf') ? (
                      <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', padding: '3rem', textAlign: 'center', border: '2px dashed var(--border)' }}>
                        <Clock size={40} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>Documento PDF Adjunto</p>
                        <a href={signedUrl || selected.file_url} target="_blank" className="btn btn-ghost" style={{ marginTop: '1rem' }}>Ver PDF completo</a>
                      </div>
                    ) : (
                      <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--bg-card)', display: 'flex', justifyContent: 'center', minHeight: 260 }}>
                        {signedUrl ? (
                          <img
                            src={signedUrl}
                            alt="Evidencia"
                            style={{ width: '100%', maxHeight: '55vh', objectFit: 'contain' }}
                            onError={e => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : (
                          <div style={{ width: '100%', minHeight: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="spinner" />
                          </div>
                        )}
                        <div style={{ display: 'none', alignItems: 'center', justifyContent: 'center', padding: '2rem', color: 'var(--text-3)', flexDirection: 'column', gap: '1rem' }}>
                          <span>⚠️ No se pudo cargar la imagen</span>
                          <button className="btn btn-ghost" onClick={() => { setSignedUrl(null); mockDB.getSignedUrl(selected.file_url).then(url => setSignedUrl(url || selected.file_url)); }}>
                            🔄 Reintentar
                          </button>
                        </div>
                        <a href={signedUrl || selected.file_url} target="_blank" className="btn btn-ghost" style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(4px)', color: 'var(--text-1)', fontSize: '0.75rem', padding: '0.4rem 0.75rem' }}>
                          <Eye size={14} /> Ver original
                        </a>
                      </div>
                    )
                  ) : (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-3)', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border)' }}>Sin imagen adjunta</div>
                  )}
                </div>

                {/* Info + acciones debajo en dos columnas */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'start' }}>
                  {/* Detalles banco */}
                  <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '0.75rem', color: 'var(--text-2)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>Información del Banco</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-2)', fontSize: '0.8rem' }}>Entidad</span>
                        <span style={{ fontWeight: 700, fontSize: '0.8rem' }}>{selected.banco}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-2)', fontSize: '0.8rem' }}>Nº Comprobante</span>
                        <span style={{ fontWeight: 700, fontSize: '0.8rem' }}>{selected.numero_comprobante}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-2)', fontSize: '0.8rem' }}>Fecha</span>
                        <span style={{ fontWeight: 700, fontSize: '0.8rem' }}>{format(new Date(selected.fecha), "d/MM/yyyy, h:mm a")}</span>
                      </div>
                    </div>
                  </div>

                  {/* Acciones + motivo rechazo */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {selected.motivo_rechazo && (
                      <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid var(--neon-red)', borderRadius: 'var(--radius-md)', padding: '0.875rem' }}>
                        <p style={{ color: 'var(--neon-red)', fontWeight: 700, marginBottom: '0.25rem', fontSize: '0.8rem' }}>Motivo de Rechazo:</p>
                        <p style={{ color: 'var(--text-1)', fontSize: '0.8rem' }}>{selected.motivo_rechazo}</p>
                      </div>
                    )}
                    {renderActionButtons(false)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-3)', textAlign: 'center' }}>
              <Clock size={48} style={{ opacity: 0.1, marginBottom: '1rem' }} />
              <p style={{ fontSize: '1.1rem' }}>Selecciona una consignación para ver los detalles y validarla</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Modal (Only on small screens) */}
      <div className="mobile-only-detail">
        {selected && (
          <div className="modal-overlay" onClick={() => setSelected(null)}>
            <div className="modal-sheet" onClick={e => e.stopPropagation()}>
              <div className="sheet-handle" />
              {/* ... resto del detalle móvil ... */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.2rem' }}>Detalle de Consignación</h2>
                <button className="btn btn-ghost btn-icon" onClick={() => setSelected(null)}><X size={20} /></button>
              </div>
              <div style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: '1rem' }}>Enviado por {selected.auxiliar_name}</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <div className="card" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-3)' }}>Banco</span>
                      <span style={{ fontWeight: 700 }}>{selected.banco}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-3)' }}>Valor</span>
                      <span style={{ fontWeight: 700, color: 'var(--neon-blue)' }}>{money(selected.valor)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-3)' }}>Comprobante</span>
                      <span style={{ fontWeight: 700 }}>#{selected.numero_comprobante}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-3)' }}>Fecha</span>
                      <span style={{ fontWeight: 700 }}>{format(new Date(selected.fecha), "d/MM/yyyy, h:mm a")}</span>
                    </div>
                  </div>

                  {selected.file_url && !selected.file_url.includes('pdf') && (
                    signedUrl
                      ? <img src={signedUrl} style={{ width: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                      : <div style={{ width: '100%', minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>
                  )}

                  {(() => {
                    const selState = String(selected.estado || '').trim().toLowerCase();
                    if (selState === 'pendiente') {
                      return (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1rem' }}>
                          <button className="btn btn-danger" onClick={() => handleAction(selected.id, 'Rechazado')}>Rechazar</button>
                          <button className="btn btn-success" onClick={() => handleAction(selected.id, 'Validado')}>Validar</button>
                        </div>
                      );
                    }

                    if (selState === 'validado') {
                      return (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1rem' }}>
                          <button className="btn btn-danger" onClick={() => handleAction(selected.id, 'Rechazado')}>Rechazar</button>
                          <button className="btn btn-primary" onClick={() => handleAction(selected.id, 'Cuadrado')}>Cuadrar Consignación</button>
                        </div>
                      );
                    }

                    if (selState === 'rechazado') {
                      return (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', marginTop: '1rem' }}>
                          <button className="btn btn-success" onClick={() => handleAction(selected.id, 'Validado')}>Corregir y Aprobar</button>
                        </div>
                      );
                    }

                    if (selState === 'cuadrado') {
                      return (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', background: 'rgba(0, 229, 160, 0.08)', border: '1px solid var(--neon-green)', borderRadius: 'var(--radius-sm)', color: 'var(--neon-green)', fontWeight: 700 }}>
                          <CheckCircle size={16} /> Consignación cuadrada y conciliada
                        </div>
                      );
                    }

                    return null;
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CajeraPanel;
