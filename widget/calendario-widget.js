// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: red; icon-glyph: calendar-alt;

// Calendario Chile y CEPAL · widget para Scriptable (iOS)
// Tamaños: pequeño, mediano y grande en la pantalla de inicio;
// circular, rectangular y en línea en la pantalla bloqueada.
// Muestra los feriados y, bajo la fecha, los eventos del día del calendario Casa del iPhone, con su hora.
// Al tocar el widget se abre la app web.

const APP_URL = "https://pablocarvallo.github.io/calendario/";

// Calendarios del iPhone cuyos eventos se muestran. En «Editar widget → Parameter» se pueden poner otros,
// separados por comas (por ejemplo: Casa, Trabajo).
const CALENDARIOS = ((typeof args !== "undefined" && args.widgetParameter) || "Casa")
  .split(",").map(s => s.trim()).filter(Boolean);

// ---------- Feriados (los mismos de index.html) ----------
// Feriados por año, con el formato "MM-DD": "Nombre".
// Para agregar un año, copia un bloque completo, cambia el año y pon sus fechas.
const FERIADOS = {
  2026: {
    chile: {
      "01-01": "Año Nuevo",
      "04-03": "Viernes Santo",
      "04-04": "Sábado Santo",
      "05-01": "Día Nacional del Trabajo",
      "05-21": "Día de las Glorias Navales",
      "06-21": "Día Nacional de los Pueblos Indígenas",
      "06-29": "San Pedro y San Pablo",
      "07-16": "Día de la Virgen del Carmen",
      "08-15": "Asunción de la Virgen",
      "09-18": "Independencia Nacional",
      "09-19": "Día de las Glorias del Ejército",
      "10-12": "Encuentro de Dos Mundos",
      "10-31": "Día de las Iglesias Evangélicas y Protestantes",
      "11-01": "Día de Todos los Santos",
      "12-08": "Inmaculada Concepción",
      "12-25": "Navidad"
    },
    cepal: {
      "01-01": "Año Nuevo",
      "03-20": "Eid al-Fitr",
      "04-03": "Viernes Santo",
      "05-01": "Día Nacional del Trabajo",
      "05-27": "Eid al-Adha",
      "06-29": "San Pedro y San Pablo",
      "09-18": "Independencia Nacional",
      "10-12": "Encuentro de Dos Mundos",
      "12-08": "Inmaculada Concepción",
      "12-25": "Navidad"
    }
  },
  2027: {
    chile: {
      "01-01": "Año Nuevo",
      "03-26": "Viernes Santo",
      "03-27": "Sábado Santo",
      "05-01": "Día Nacional del Trabajo",
      "05-21": "Día de las Glorias Navales",
      "06-21": "Día Nacional de los Pueblos Indígenas",
      "06-28": "San Pedro y San Pablo",
      "07-16": "Día de la Virgen del Carmen",
      "08-15": "Asunción de la Virgen",
      "09-17": "Feriado adicional de Fiestas Patrias",
      "09-18": "Independencia Nacional",
      "09-19": "Día de las Glorias del Ejército",
      "10-11": "Encuentro de Dos Mundos",
      "10-31": "Día de las Iglesias Evangélicas y Protestantes",
      "11-01": "Día de Todos los Santos",
      "12-08": "Inmaculada Concepción",
      "12-25": "Navidad"
    },
    cepal: {
      "01-01": "Año Nuevo",
      "03-09": "Eid al-Fitr",
      "03-26": "Viernes Santo",
      "05-17": "Eid al-Adha",
      "06-21": "Día Nacional de los Pueblos Indígenas",
      "06-28": "San Pedro y San Pablo",
      "09-17": "Fiestas Patrias",
      "10-11": "Encuentro de Dos Mundos",
      "11-01": "Día de Todos los Santos",
      "12-08": "Inmaculada Concepción"
    }
  }
};
const LAST = Math.max(...Object.keys(FERIADOS).map(Number));

// ---------- Textos ----------
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MESES_C = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIAS_C = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

// ---------- Colores de la app (claro / oscuro) ----------
const dyn = (light, dark) => Color.dynamic(new Color(light), new Color(dark));
const C = {
  paper: dyn("#FFFFFF", "#17201A"),
  ink: dyn("#1B2620", "#E7EFE9"),
  muted: dyn("#5F6D65", "#97A59C"),
  soft: dyn("#EFF4F0", "#1F2922"),
  line: dyn("#DCE4DE", "#27322B"),
  sageTint: dyn("#D3E5D8", "#2A3D30"),
  chile: dyn("#D9362C", "#FF6B5E"),
  chileInk: dyn("#B32A21", "#FF9F94"),
  chileTint: dyn("#FCDCD7", "#44201C"),
  cepal: dyn("#C77D00", "#F4B740"),
  cepalInk: dyn("#8A5000", "#F6C766"),
  cepalDot: dyn("#EFA51B", "#F4B740"),
  cepalTint: dyn("#FCEDC7", "#3B2D10"),
  casa: dyn("#2F7D6B", "#6CC2A8"),
  casaInk: dyn("#1F5E50", "#8FD6C0"),
  casaTint: dyn("#DCEEE7", "#1D3A32")
};

// ---------- Tipografías del sistema ----------
const F = {
  num: s => new Font("AvenirNextCondensed-Heavy", s),
  bold: s => new Font("AvenirNext-Bold", s),
  demi: s => new Font("AvenirNext-DemiBold", s),
  medium: s => new Font("AvenirNext-Medium", s)
};

// ---------- Fechas y feriados ----------
const pad = n => String(n).padStart(2, "0");
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const ymd = (y, m, d) => new Date(y, m, d);
const add = (d, n) => ymd(d.getFullYear(), d.getMonth(), d.getDate() + n);
const keyOf = d => pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const daysBetween = (a, b) => Math.round((b - a) / 864e5);

// kind: color de la fecha (los domingos van en rojo). tag: feriado con nombre, que se indica en texto.
function info(d) {
  const dow = d.getDay();
  const data = FERIADOS[d.getFullYear()];
  const k = keyOf(d);
  const chileName = data ? data.chile[k] || null : null;
  const cepalName = data ? data.cepal[k] || null : null;
  const red = !!chileName || dow === 0;
  const kind = red && cepalName ? "both" : red ? "chile" : cepalName ? "cepal" : "none";
  const tag = chileName && cepalName ? "both" : chileName ? "chile" : cepalName ? "cepal" : null;
  return { dow, kind, tag, name: chileName || cepalName };
}

function label(i) {
  if (i.tag === "both") return "Feriado Chile y CEPAL";
  if (i.tag === "chile") return "Feriado Chile";
  if (i.tag === "cepal") return "Feriado CEPAL";
  return "";
}

function nextHoliday(d) {
  for (let x = add(d, 1); x.getFullYear() <= LAST; x = add(x, 1)) if (info(x).tag) return x;
  return null;
}

function nextText(d, long) {
  const n = nextHoliday(d);
  if (!n) return d.getFullYear() > LAST ? "Faltan los feriados de " + d.getFullYear() : "No hay más feriados cargados";
  const diff = daysBetween(d, n);
  if (!long) return "Próx. feriado: " + DIAS_C[n.getDay()] + " " + n.getDate() + " " + MESES_C[n.getMonth()];
  const anio = n.getFullYear() !== d.getFullYear() ? " de " + n.getFullYear() : "";
  return "Próximo feriado: " + DIAS[n.getDay()] + " " + n.getDate() + " de " + MESES[n.getMonth()] + anio + ", " + (diff === 1 ? "mañana" : "en " + diff + " días");
}

const numColor = k => (k === "cepal" ? C.cepal : k === "none" ? C.ink : C.chile);
const numShadow = k => (k === "chile" ? C.chileTint : k === "none" ? C.sageTint : C.cepalTint);
const tagInk = t => (t === "cepal" ? C.cepalInk : C.chileInk);
const tagTint = t => (t === "cepal" ? C.cepalTint : C.chileTint);

// ---------- Eventos del calendario Casa ----------
// Se leen del calendario del iPhone (Scriptable pide permiso la primera vez que el script corre en la app).
const hhmm = d => pad(d.getHours()) + ":" + pad(d.getMinutes());

async function leerEventos(desde, hasta) {
  try {
    const nombres = CALENDARIOS.map(n => n.toLowerCase());
    const cals = (await Calendar.forEvents()).filter(c => nombres.includes(String(c.title).toLowerCase()));
    if (!cals.length) return [];
    return await CalendarEvent.between(desde, hasta, cals);
  } catch (e) {
    return [];   // sin permiso para el calendario: el widget muestra solo los feriados
  }
}

// Eventos de un día, como en la app: los de todo el día primero y luego por hora.
// Un evento de varios días muestra su hora de inicio el primer día, «hasta» el último y «Todo el día» entre medio.
function eventosDelDia(eventos, d) {
  const d0 = d, d1 = add(d, 1), out = [];
  for (const e of eventos) {
    const s = e.startDate, f = e.endDate;
    const toca = s < d1 && (f > d0 || (+f === +s && s >= d0));
    if (!toca) continue;
    let hora = null, fin = null, todo = false;
    if (e.isAllDay) todo = true;
    else if (s >= d0) { hora = hhmm(s); if (f > s && f <= d1) fin = f < d1 ? hhmm(f) : "24:00"; }
    else if (f <= d1) fin = hhmm(f);
    else todo = true;
    out.push({ titulo: e.title || "Sin título", todo, hora, fin, inicio: s, termino: f });
  }
  const orden = x => (x.todo ? "0" : x.hora === null ? "1" : "2" + x.hora);
  return out.sort((a, b) => (orden(a) < orden(b) ? -1 : orden(a) > orden(b) ? 1 : a.titulo.localeCompare(b.titulo, "es")));
}

// Un evento sin duración (empieza y termina a la misma hora) se da por terminado media hora después
const terminado = (x, ahora) => !x.todo && (+x.termino > +x.inicio ? +x.termino <= +ahora : +x.inicio + 30 * 60000 <= +ahora);
const cuando = x => (x.todo ? "Todo el día" : x.hora ? x.hora : "hasta " + x.fin);

// Lista que cabe en «max» líneas. Si no caben todos, primero se quitan los que ya terminaron, y si aún
// sobran, la última línea dice cuántos más quedan.
function recortar(lista, max, ahora) {
  if (lista.length <= max) return { ver: lista, mas: 0 };
  const vigentes = lista.filter(x => !terminado(x, ahora));
  const base = vigentes.length ? vigentes : lista;
  if (base.length <= max) return { ver: base, mas: 0 };
  return { ver: base.slice(0, max - 1), mas: base.length - (max - 1) };
}

// ---------- Piezas del widget ----------
function text(parent, str, font, color, lines = 1, scale = 0.6) {
  const t = parent.addText(str);
  t.font = font;
  t.textColor = color;
  t.lineLimit = lines;
  t.minimumScaleFactor = scale;
  return t;
}

// Fila horizontal; align: "center", "left" o "right"
function row(parent, align, build) {
  const r = parent.addStack();
  r.layoutHorizontally();
  r.centerAlignContent();
  if (align !== "left") r.addSpacer();
  build(r);
  if (align !== "right") r.addSpacer();
  return r;
}

function bigNumber(parent, d, i, size) {
  row(parent, "center", r => {
    const t = text(r, String(d.getDate()), F.num(size), numColor(i.kind), 1, 0.5);
    t.shadowColor = numShadow(i.kind);
    t.shadowRadius = 0;
    t.shadowOffset = new Point(Math.round(size * 0.05), Math.round(size * 0.045));
  });
}

function chip(parent, i, size) {
  const c = parent.addStack();
  c.layoutHorizontally();
  c.centerAlignContent();
  c.setPadding(size * 0.35, size * 0.8, size * 0.35, size * 0.9);
  c.cornerRadius = size;
  c.backgroundColor = tagTint(i.tag);
  const dots = i.tag === "both" ? [C.chile, C.cepalDot] : [i.tag === "cepal" ? C.cepalDot : C.chile];
  for (const color of dots) text(c, "●", Font.systemFont(size * 0.62), color, 1, 1);
  c.addSpacer(size * 0.4);
  text(c, label(i), F.demi(size), tagInk(i.tag), 1, 0.6);
  return c;
}

// Hoja del día: mes, día de la semana, número grande y feriado
function daySheet(parent, d, o) {
  const i = info(d);
  const col = parent.addStack();
  col.layoutVertically();
  row(col, "center", r => text(r, MESES[d.getMonth()].toUpperCase(), F.bold(o.month), C.ink));
  row(col, "center", r => text(r, cap(DIAS[i.dow]), F.medium(o.weekday), C.muted));
  bigNumber(col, d, i, o.num);
  if (i.tag) {
    row(col, "center", r => chip(r, i, o.chip));
    if (o.name) {
      col.addSpacer(o.gap || 4);
      row(col, "center", r => text(r, i.name, F.demi(o.name), C.ink, 2, 0.7).centerAlignText());
    }
  } else if (o.next) {
    row(col, "center", r => text(r, nextText(d, o.long), F.medium(o.next), C.muted, 2, 0.7).centerAlignText());
  }
  return col;
}

// Tarjeta del día anterior o siguiente
function neighborCard(parent, d, size, align) {
  const i = info(d);
  const c = parent.addStack();
  c.layoutHorizontally();
  c.centerAlignContent();
  c.backgroundColor = C.soft;
  c.cornerRadius = size * 0.55;
  c.setPadding(size * 0.28, size * 0.45, size * 0.28, size * 0.5);
  if (align === "right") c.addSpacer();
  const n = text(c, String(d.getDate()), F.num(size), numColor(i.kind), 1, 0.7);
  c.addSpacer(size * 0.3);
  const t = c.addStack();
  t.layoutVertically();
  text(t, cap(DIAS[i.dow]), F.demi(size * 0.42), C.muted, 1, 0.7);
  const lb = label(i);
  if (lb) text(t, lb, F.demi(size * 0.4), tagInk(i.tag), 1, 0.6);
  if (align !== "right") c.addSpacer();
  return c;
}

// Fila de un evento: hora en una píldora verde y título; los que ya terminaron van en gris
function eventRow(parent, x, o, ahora) {
  const r = parent.addStack();
  r.layoutHorizontally();
  r.centerAlignContent();
  const p = r.addStack();
  p.layoutHorizontally();
  p.centerAlignContent();
  p.size = new Size(o.pill, 0);
  p.setPadding(o.size * 0.22, 3, o.size * 0.22, 3);
  p.cornerRadius = o.size * 0.5;
  p.backgroundColor = C.casaTint;
  p.addSpacer();
  if (x.todo) text(p, "Todo\nel día", F.bold(o.size * 0.68), C.casaInk, 2, 0.6).centerAlignText();
  else text(p, cuando(x), x.hora ? F.num(o.size * 1.05) : F.bold(o.size * 0.72), C.casaInk, 1, 0.5);
  p.addSpacer();
  r.addSpacer(o.size * 0.5);
  text(r, x.titulo, F.demi(o.size), terminado(x, ahora) ? C.muted : C.ink, 1, 0.75);
  r.addSpacer();
  return r;
}

function eventList(parent, lista, max, o, ahora) {
  const { ver, mas } = recortar(lista, max, ahora);
  ver.forEach((x, k) => {
    if (k) parent.addSpacer(o.gap);
    eventRow(parent, x, o, ahora);
  });
  if (mas) {
    parent.addSpacer(o.gap);
    row(parent, "left", r => {
      r.addSpacer(o.pill + o.size * 0.5);
      text(r, "+" + mas + (mas === 1 ? " evento más" : " eventos más"), F.demi(o.size * 0.9), C.muted, 1, 0.7);
    });
  }
}

// ---------- Tamaños ----------
function small(w, d, ev, ahora) {
  const quedan = ev.filter(x => !terminado(x, ahora));
  if (!quedan.length) {
    w.setPadding(10, 10, 10, 10);
    daySheet(w, d, { month: 12, weekday: 12, num: 58, chip: 10, next: 9.5 });
    return;
  }
  // Con eventos: número a la izquierda, mes y día al lado, y debajo lo que queda del día
  const i = info(d);
  w.setPadding(12, 12, 12, 12);
  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  const n = text(top, String(d.getDate()), F.num(44), numColor(i.kind), 1, 0.6);
  n.shadowColor = numShadow(i.kind);
  n.shadowRadius = 0;
  n.shadowOffset = new Point(2, 2);
  top.addSpacer(8);
  const c = top.addStack();
  c.layoutVertically();
  text(c, MESES[d.getMonth()].toUpperCase(), F.bold(11), C.ink, 1, 0.6);
  text(c, cap(DIAS[i.dow]), F.medium(11), C.muted, 1, 0.7);
  if (i.tag) text(c, label(i), F.demi(9), tagInk(i.tag), 1, 0.6);
  top.addSpacer();
  w.addSpacer(8);
  eventList(w, quedan, 3, { size: 11, pill: 40, gap: 5 }, ahora);
  w.addSpacer();
}

function medium(w, d, ev, ahora) {
  w.setPadding(12, 14, 12, 12);
  const i = info(d);
  const h = w.addStack();
  h.layoutHorizontally();
  h.centerAlignContent();
  const left = daySheet(h, d, { month: 12, weekday: 12, num: 62, chip: 10 });
  left.size = new Size(ev.length ? 128 : 140, 0);
  h.addSpacer(10);
  const right = h.addStack();
  right.layoutVertically();
  if (ev.length) {
    // Eventos del día en lugar del día anterior y el siguiente, centrados en el alto
    right.addSpacer();
    if (i.tag) {
      row(right, "left", r => text(r, i.name, F.demi(11), C.ink, 1, 0.7));
      right.addSpacer(6);
    }
    eventList(right, ev, 4, { size: 11.5, pill: 44, gap: 6 }, ahora);
    right.addSpacer();
    return;
  }
  row(right, "left", r => {
    if (i.tag) text(r, i.name, F.demi(12), C.ink, 2, 0.7);
    else text(r, nextText(d, true), F.medium(11), C.muted, 2, 0.7);
  });
  right.addSpacer();
  neighborCard(right, add(d, -1), 24);
  right.addSpacer(6);
  neighborCard(right, add(d, 1), 24);
}

function large(w, d, ev, ahora) {
  if (ev.length) {
    // Con eventos: la hoja se achica y los eventos van bajo la fecha
    // Con uno o dos eventos queda espacio para una hoja más grande
    const pocos = ev.length <= 2;
    w.setPadding(14, 16, 14, 16);
    if (pocos) w.addSpacer();
    daySheet(w, d, pocos ? { month: 18, weekday: 16, num: 92, chip: 13 } : { month: 16, weekday: 14, num: 64, chip: 12 });
    w.addSpacer(10);
    eventList(w, ev, 4, { size: 13, pill: 52, gap: 7 }, ahora);
    w.addSpacer();
    const rule = w.addStack();
    rule.layoutHorizontally();
    rule.backgroundColor = C.line;
    rule.size = new Size(0, 1.5);
    rule.addSpacer();
    w.addSpacer(10);
    const nb = w.addStack();
    nb.layoutHorizontally();
    neighborCard(nb, add(d, -1), 24, "left");
    nb.addSpacer(10);
    neighborCard(nb, add(d, 1), 24, "right");
    return;
  }
  w.setPadding(16, 16, 16, 16);
  w.addSpacer();
  daySheet(w, d, { month: 20, weekday: 18, num: 118, chip: 14, name: 16, gap: 6, next: 13, long: true });
  w.addSpacer();
  const rule = w.addStack();
  rule.layoutHorizontally();
  rule.backgroundColor = C.line;
  rule.size = new Size(0, 1.5);
  rule.addSpacer();
  w.addSpacer(12);
  const nb = w.addStack();
  nb.layoutHorizontally();
  neighborCard(nb, add(d, -1), 30, "left");
  nb.addSpacer(10);
  neighborCard(nb, add(d, 1), 30, "right");
}

function circular(w, d, ev, ahora) {
  const i = info(d);
  const quedan = ev.filter(x => !terminado(x, ahora)).length;
  w.addAccessoryWidgetBackground = true;
  w.setPadding(2, 2, 2, 2);
  row(w, "center", r => text(r, DIAS_C[i.dow].toUpperCase(), F.bold(10), Color.white()));
  row(w, "center", r => text(r, String(d.getDate()), F.num(26), Color.white(), 1, 0.7));
  if (i.tag) row(w, "center", r => text(r, "FERIADO", F.bold(7), Color.white()));
  else if (quedan) row(w, "center", r => text(r, quedan + (quedan === 1 ? " EVENTO" : " EVENTOS"), F.bold(7), Color.white(), 1, 0.6));
}

const lineaEvento = x => (x.todo ? "" : cuando(x) + " ") + x.titulo;

function rectangular(w, d, ev, ahora) {
  const i = info(d);
  const quedan = ev.filter(x => !terminado(x, ahora));
  w.setPadding(0, 0, 0, 0);
  if (quedan.length) {
    // Fecha (y feriado) arriba; debajo, lo que queda del día
    const fecha = cap(DIAS_C[i.dow]) + " " + d.getDate() + " " + MESES_C[d.getMonth()] + (i.tag ? " · Feriado" : "");
    row(w, "left", r => text(r, fecha, F.bold(13), Color.white(), 1, 0.6));
    const [a, b] = quedan;
    row(w, "left", r => text(r, lineaEvento(a), F.medium(12), Color.white(), 1, 0.7));
    if (b) {
      const extra = quedan.length > 2 ? "  +" + (quedan.length - 2) : "";
      row(w, "left", r => text(r, lineaEvento(b) + extra, F.medium(12), Color.white(), 1, 0.7));
    }
    return;
  }
  row(w, "left", r => text(r, cap(DIAS[i.dow]) + " " + d.getDate() + " de " + MESES[d.getMonth()], F.bold(14), Color.white(), 1, 0.7));
  if (i.tag) {
    row(w, "left", r => text(r, label(i), F.demi(12), Color.white(), 1, 0.7));
    row(w, "left", r => text(r, i.name, F.medium(12), Color.white(), 1, 0.7));
  } else {
    row(w, "left", r => text(r, nextText(d, false), F.medium(12), Color.white(), 2, 0.7));
  }
}

function inline(w, d, ev, ahora) {
  const i = info(d);
  const head = cap(DIAS_C[i.dow]) + " " + d.getDate() + " " + MESES_C[d.getMonth()];
  // El próximo evento con hora que no ha terminado; si no hay, uno de todo el día; si no, el feriado
  const quedan = ev.filter(x => !terminado(x, ahora));
  const prox = quedan.find(x => !x.todo) || quedan[0];
  const tail = prox ? lineaEvento(prox) : i.tag ? label(i) : nextText(d, false).replace("Próx. feriado:", "próx. feriado");
  w.addText(head + " · " + tail);
}

// Próxima actualización: a medianoche, al empezar o terminar un evento de hoy, y a lo más cada 30 minutos
// (iOS decide el momento exacto)
function proximaActualizacion(ev, ahora, hoy) {
  let t = +new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1, 0, 1);
  t = Math.min(t, +ahora + 30 * 60000);
  for (const x of ev) for (const m of [x.inicio, x.termino]) if (+m > +ahora + 60000) t = Math.min(t, +m + 30000);
  return new Date(t);
}

// ---------- Armar y mostrar ----------
const now = new Date();
const today = ymd(now.getFullYear(), now.getMonth(), now.getDate());
const family = config.widgetFamily || "medium";
const eventos = eventosDelDia(await leerEventos(today, add(today, 1)), today);

const w = new ListWidget();
w.url = APP_URL;
w.refreshAfterDate = proximaActualizacion(eventos, now, today);
if (!family.startsWith("accessory")) w.backgroundColor = C.paper;

if (family === "small") small(w, today, eventos, now);
else if (family === "large" || family === "extraLarge") large(w, today, eventos, now);
else if (family === "accessoryCircular") circular(w, today, eventos, now);
else if (family === "accessoryRectangular") rectangular(w, today, eventos, now);
else if (family === "accessoryInline") inline(w, today, eventos, now);
else medium(w, today, eventos, now);

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentMedium();
}
Script.complete();
