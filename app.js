/* =================================================================
   GUAYTAM-GOTCHI — app.js v2.0
   Patrones OOP + Skins por Evolución + Mini-Juegos Balanceados
   ================================================================= */

// ==========================================
// 1. SINGLETON — RelojAmbateño
// ==========================================
class RelojAmbateno {
  constructor() {
    if (RelojAmbateno.instancia) return RelojAmbateno.instancia;
    this.ticks = 0;
    this.suscriptores = [];
    this.intervalo = null;
    RelojAmbateno.instancia = this;
  }
  suscribir(callback) {
    this.suscriptores.push(callback);
  }
  iniciar() {
    this.intervalo = setInterval(() => {
      this.ticks++;
      this.suscriptores.forEach((fn) => fn(this.ticks));
      this.verificarEventosAleatorios();
    }, 2500);
  }
  detener() {
    clearInterval(this.intervalo);
  }
  verificarEventosAleatorios() {
    if (Math.random() < 0.05)
      document.dispatchEvent(new CustomEvent("eventoCeniza"));
    if (Math.random() < 0.04)
      document.dispatchEvent(new CustomEvent("eventoTemblor"));
    if (Math.random() < 0.03)
      document.dispatchEvent(new CustomEvent("eventoFFF"));
  }
}
const relojGlobal = new RelojAmbateno();

// ==========================================
// 2. STRATEGY — Etapas de Evolución (con skins)
// ==========================================
class EstrategiaEvolucion {
  aplicarDesgaste(g) {}
  obtenerDatos() {
    return { id: "base", nombre: "BASE" };
  }
}

class ComportamientoPepa extends EstrategiaEvolucion {
  aplicarDesgaste(g) {
    g.filo = Math.max(0, g.filo - 1);
    g.lustre = Math.max(0, g.lustre - 2);
  }
  obtenerDatos() {
    return {
      id: "pepa",
      nombre: "PEPA DE FICOA",
      skinId: "skin-pepa",
      bgClass: "bg-etapa-pepa",
      auraColor: "rgba(120,200,80,0.18)",
    };
  }
}

class ComportamientoGuagua extends EstrategiaEvolucion {
  aplicarDesgaste(g) {
    g.filo = Math.max(0, g.filo - 3);
    g.lustre = Math.max(0, g.lustre - 2);
  }
  obtenerDatos() {
    return {
      id: "guagua",
      nombre: "GUAYTAMBITO GUAGUA",
      skinId: "skin-guagua",
      bgClass: "bg-etapa-guagua",
      auraColor: "rgba(200,160,48,0.18)",
    };
  }
}

class ComportamientoChanejo extends EstrategiaEvolucion {
  aplicarDesgaste(g) {
    g.filo = Math.max(0, g.filo - 5);
    g.lustre = Math.max(0, g.lustre - 3);
    g.altivez = Math.max(0, g.altivez - 2);
  }
  obtenerDatos() {
    return {
      id: "chanejo",
      nombre: "CHANEJO REBELDE",
      skinId: "skin-chanejo",
      bgClass: "bg-etapa-chanejo",
      auraColor: "rgba(217,95,27,0.22)",
    };
  }
}

class ComportamientoIlustre extends EstrategiaEvolucion {
  aplicarDesgaste(g) {
    g.filo = Math.max(0, g.filo - 2);
    g.lustre = Math.max(0, g.lustre - 1);
  }
  obtenerDatos() {
    return {
      id: "ilustre",
      nombre: "GUAYTAMBO ILUSTRE",
      skinId: "skin-ilustre",
      bgClass: "bg-etapa-ilustre",
      auraColor: "rgba(184,124,200,0.25)",
    };
  }
}

// ==========================================
// 3. STATE — Estados de salud
// ==========================================
class EstadoGuaytambo {
  constructor(g) {
    this.g = g;
  }
  actualizar() {}
  reaccionarAInteraccion() {
    return true;
  }
  obtenerNombre() {
    return "DESCONOCIDO";
  }
  obtenerClaseCSS() {
    return "";
  }
}

class EstadoTranquilo extends EstadoGuaytambo {
  actualizar() {
    if (this.g.filo <= 0 || this.g.lustre <= 0)
      this.g.cambiarEstado(new EstadoPasmadoCritico(this.g));
    else if (this.g.filo < 40) this.g.cambiarEstado(new EstadoFiludo(this.g));
  }
  obtenerNombre() {
    return "TRANQUILO";
  }
  obtenerClaseCSS() {
    return "estado-tranquilo";
  }
}

class EstadoFiludo extends EstadoGuaytambo {
  actualizar() {
    if (this.g.filo <= 0 || this.g.lustre <= 0)
      this.g.cambiarEstado(new EstadoPasmadoCritico(this.g));
    else if (this.g.filo >= 60)
      this.g.cambiarEstado(new EstadoTranquilo(this.g));
  }
  obtenerNombre() {
    return "CON FILO";
  }
  obtenerClaseCSS() {
    return "estado-filudo";
  }
}

class EstadoPasmadoCritico extends EstadoGuaytambo {
  reaccionarAInteraccion() {
    return false;
  }
  actualizar() {}
  obtenerNombre() {
    return "PASMADO CRÍTICO";
  }
  obtenerClaseCSS() {
    return "estado-pasmado";
  }
}

// ==========================================
// 4. FACTORY METHOD — Consumibles y Eventos
// ==========================================
class CreadorConsumible {
  crearItem(tipo) {
    throw new Error("No implementado");
  }
  obtener(tipo) {
    return this.crearItem(tipo);
  }
}

class CreadorAlimento extends CreadorConsumible {
  crearItem(tipo) {
    const recetario = {
      pan_atocha: {
        nombre: "Pan de Atocha",
        filo: 20,
        altivez: 10,
        lustre: -2,
        costo: 8,
      },
      llapingacho: {
        nombre: "Llapingacho",
        filo: 100,
        altivez: 5,
        lustre: -20,
        costo: 14,
      },
      gallina_pinllo: {
        nombre: "Gallina de Pinllo",
        filo: 50,
        altivez: 30,
        lustre: -5,
        costo: 11,
      },
    };
    return (
      recetario[tipo] ?? {
        nombre: "Agua de Guaytambo",
        filo: 10,
        altivez: 0,
        lustre: 0,
        costo: 4,
      }
    );
  }
}

class CreadorEvento extends CreadorConsumible {
  crearItem(tipo) {
    const catalogo = {
      ceniza: {
        nombre: "Ceniza Volcánica",
        lustre: -50,
        altivez: 0,
        espiritu_fff: 0,
      },
      temblor: {
        nombre: "Temblor",
        lustre: -10,
        altivez: -30,
        espiritu_fff: 0,
      },
      fff: { nombre: "Fiesta FFF", lustre: 20, altivez: 20, espiritu_fff: 40 },
    };
    return catalogo[tipo] ?? { lustre: 0, altivez: 0, espiritu_fff: 0 };
  }
}

const fabricaAlimentos = new CreadorAlimento();
const fabricaEventos = new CreadorEvento();

// ==========================================
// 5. OBSERVER — Guaytamgotchi (Sujeto)
// ==========================================
class Guaytamgotchi {
  constructor() {
    this.filo = 100;
    this.lustre = 100;
    this.altivez = 100;
    this.espiritu_fff = 100;
    this.monedas = 0;
    this.costoLustrar = 7;
    this.costoLimpiar = 5;

    this.observadores = [];
    this.estrategiaEvolucion = new ComportamientoPepa();
    this.estadoActual = new EstadoTranquilo(this);

    relojGlobal.suscribir((ticks) => this.procesarTick(ticks));
  }

  suscribirUI(obs) {
    this.observadores.push(obs);
  }
  notificarUI() {
    this.observadores.forEach((o) => o.actualizar(this));
  }
  cambiarEstado(n) {
    this.estadoActual = n;
    this.notificarUI();
  }

  puedePagar(costo) {
    return this.monedas >= costo;
  }
  gastarMonedas(costo) {
    if (!this.puedePagar(costo)) return false;
    this.monedas -= costo;
    return true;
  }
  estaSucio() {
    return this.lustre <= 40;
  }
  recompensarJuego(puntos, esRecord = false) {
    const base = puntos <= 0 ? 0 : Math.max(1, Math.floor(puntos / 25));
    const bonus = esRecord ? 2 : 0;
    const total = base + bonus;
    if (total > 0) this.monedas += total;
    this.notificarUI();
    return { base, bonus, total };
  }

  procesarTick(ticks) {
    const pasmado = this.estadoActual.obtenerNombre() === "PASMADO CRÍTICO";
    if (!pasmado) {
      this.estrategiaEvolucion.aplicarDesgaste(this);
      this.espiritu_fff = Math.max(0, this.espiritu_fff - 1);
      if (this.espiritu_fff < 30) this.altivez = Math.max(0, this.altivez - 1);

      if (ticks >= 15 && this.estrategiaEvolucion instanceof ComportamientoPepa)
        this.evolucionar(new ComportamientoGuagua());
      if (
        ticks >= 35 &&
        this.estrategiaEvolucion instanceof ComportamientoGuagua
      )
        this.evolucionar(new ComportamientoChanejo());
      if (
        ticks >= 60 &&
        this.estrategiaEvolucion instanceof ComportamientoChanejo
      )
        this.evolucionar(new ComportamientoIlustre());
    }
    this.estadoActual.actualizar();
    this.notificarUI();
  }

  evolucionar(nuevaEstrategia) {
    this.estrategiaEvolucion = nuevaEstrategia;
    const datos = nuevaEstrategia.obtenerDatos();
    document.dispatchEvent(
      new CustomEvent("eventoNotificacion", {
        detail: { msj: `¡Evolucionó a ${datos.nombre}!`, tipo: "evolucion" },
      }),
    );
    document.dispatchEvent(
      new CustomEvent("eventoEvolucion", {
        detail: { etapa: datos },
      }),
    );
  }

  alimentar(tipo) {
    if (!this.estadoActual.reaccionarAInteraccion())
      return { ok: false, motivo: "bloqueado" };
    const a = fabricaAlimentos.obtener(tipo);
    if (!this.gastarMonedas(a.costo))
      return { ok: false, motivo: "monedas", costo: a.costo, nombre: a.nombre };
    this.filo = Math.min(100, this.filo + a.filo);
    this.altivez = Math.min(100, this.altivez + a.altivez);
    this.lustre = Math.max(0, this.lustre + a.lustre);
    this.estadoActual.actualizar();
    this.notificarUI();
    return { ok: true, item: a };
  }

  jugar(puntos) {
    if (!this.estadoActual.reaccionarAInteraccion()) return;
    this.altivez = Math.min(100, this.altivez + Math.floor(puntos * 0.4));
    this.espiritu_fff = Math.min(
      100,
      this.espiritu_fff + Math.floor(puntos * 0.3),
    );
    this.filo = Math.max(0, this.filo - 10);
    this.lustre = Math.max(0, this.lustre - 5);
    this.estadoActual.actualizar();
    this.notificarUI();
  }

  lustrar() {
    if (!this.estadoActual.reaccionarAInteraccion())
      return { ok: false, motivo: "bloqueado" };
    if (!this.gastarMonedas(this.costoLustrar))
      return { ok: false, motivo: "monedas", costo: this.costoLustrar };
    this.lustre = Math.min(100, this.lustre + 40);
    this.estadoActual.actualizar();
    this.notificarUI();
    return { ok: true, costo: this.costoLustrar };
  }

  limpiar() {
    if (!this.estadoActual.reaccionarAInteraccion())
      return { ok: false, motivo: "bloqueado" };
    if (!this.gastarMonedas(this.costoLimpiar))
      return { ok: false, motivo: "monedas", costo: this.costoLimpiar };
    this.lustre = Math.min(100, this.lustre + 25);
    this.altivez = Math.min(100, this.altivez + 5);
    this.estadoActual.actualizar();
    this.notificarUI();
    return { ok: true, costo: this.costoLimpiar };
  }

  recibirCeniza() {
    if (this.estadoActual.obtenerNombre() === "PASMADO CRÍTICO") return;
    const ev = fabricaEventos.obtener("ceniza");
    const impacto =
      this.espiritu_fff > 70
        ? Math.floor(Math.abs(ev.lustre) * 0.5)
        : Math.abs(ev.lustre);
    this.lustre = Math.max(0, this.lustre - impacto);
    this.estadoActual.actualizar();
    this.notificarUI();
  }

  recibirTemblor() {
    if (this.estadoActual.obtenerNombre() === "PASMADO CRÍTICO") return;
    const ev = fabricaEventos.obtener("temblor");
    this.lustre = Math.max(0, this.lustre + ev.lustre);
    this.altivez = Math.max(0, this.altivez + ev.altivez);
    this.estadoActual.actualizar();
    this.notificarUI();
  }

  recibirFFF() {
    if (this.estadoActual.obtenerNombre() === "PASMADO CRÍTICO") return;
    const ev = fabricaEventos.obtener("fff");
    this.lustre = Math.min(100, this.lustre + ev.lustre);
    this.altivez = Math.min(100, this.altivez + ev.altivez);
    this.espiritu_fff = Math.min(100, this.espiritu_fff + ev.espiritu_fff);
    this.estadoActual.actualizar();
    this.notificarUI();
  }

  mingaComunitaria() {
    this.filo = 50;
    this.lustre = 50;
    this.altivez = 100;
    this.espiritu_fff = Math.min(100, this.espiritu_fff + 20);
    this.cambiarEstado(new EstadoTranquilo(this));
    this.notificarUI();
  }
}

// ==========================================
// SISTEMA DE RÉCORDS
// ==========================================
const Records = {
  key: "guaytamgotchi_records",
  cargar() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || {};
    } catch {
      return {};
    }
  },
  guardar(juego, puntos) {
    const r = this.cargar();
    if (!r[juego] || puntos > r[juego]) {
      r[juego] = puntos;
      try {
        localStorage.setItem(this.key, JSON.stringify(r));
      } catch {}
      return true;
    }
    return false;
  },
  obtener(juego) {
    return this.cargar()[juego] || 0;
  },
};

// ==========================================
// MINI-JUEGO: ATRAPA LAS FRUTAS (Balanceado)
// ==========================================
class MiniJuegoAtrapaFrutas {
  constructor(canvas, onTerminar) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onTerminar = onTerminar;
    this.frutas = [];
    this.puntos = 0;
    this.vidas = 3;
    this.corriendo = false;
    this.frameId = null;
    this.elapsedMs = 0;
    this.lastTimestamp = null;
    this.ultimoSpawnMs = -1200;
    this.canastX = canvas.width / 2;
    this.canastW = 62;

    this._onMouseMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      this.canastX = (e.clientX - rect.left) * scaleX;
    };
    this._onTouch = (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      this.canastX = (e.touches[0].clientX - rect.left) * scaleX;
    };
  }
  getDificultad() {
    const segundos = this.elapsedMs / 1000;
    const progreso = Math.min(1, segundos / 90);
    const nivel = 1 + Math.min(8, Math.floor(segundos / 12));
    const spawnIntervalMs = Math.max(320, 1050 - segundos * 8);
    const velBase = 88 + progreso * 142;
    const velExtra = 34 + progreso * 96;
    const cenizaProb = 0.06 + progreso * 0.14;
    const maxObjetos = Math.min(10, 2 + Math.floor(segundos / 15));
    const maxPorSpawn = segundos < 25 ? 2 : segundos < 50 ? 3 : 4;
    return {
      nivel,
      spawnIntervalMs,
      velBase,
      velExtra,
      cenizaProb,
      maxObjetos,
      maxPorSpawn,
    };
  }
  crearObjeto(dif, W) {
    return {
      x: 16 + Math.random() * (W - 32),
      y: -12,
      vel: dif.velBase + Math.random() * dif.velExtra,
      r: 9 + Math.random() * 5,
      color: ["#c8a030", "#d95f1b", "#2e8a50", "#b87cc8"][
        Math.floor(Math.random() * 4)
      ],
      tipo: Math.random() < dif.cenizaProb ? "ceniza" : "fruta",
    };
  }

  iniciar() {
    this.frutas = [];
    this.puntos = 0;
    this.vidas = 3;
    this.corriendo = true;
    this.elapsedMs = 0;
    this.lastTimestamp = null;
    this.ultimoSpawnMs = -1200;
    this.canvas.addEventListener("mousemove", this._onMouseMove);
    this.canvas.addEventListener("touchmove", this._onTouch, {
      passive: false,
    });
    this.frameId = requestAnimationFrame((ts) => this.loop(ts));
  }

  loop(timestamp) {
    if (!this.corriendo) return;
    if (this.lastTimestamp == null) this.lastTimestamp = timestamp;
    const deltaMs = Math.min(42, Math.max(16, timestamp - this.lastTimestamp));
    const deltaSec = deltaMs / 1000;
    this.lastTimestamp = timestamp;
    this.elapsedMs += deltaMs;
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f0f12";
    ctx.fillRect(0, 0, W, H);

    const dif = this.getDificultad();

    if (
      this.elapsedMs - this.ultimoSpawnMs >= dif.spawnIntervalMs &&
      this.frutas.length < dif.maxObjetos
    ) {
      this.ultimoSpawnMs = this.elapsedMs;
      const libres = dif.maxObjetos - this.frutas.length;
      const cantidad = Math.min(
        libres,
        1 + Math.floor(Math.random() * dif.maxPorSpawn),
      );
      for (let i = 0; i < cantidad; i++) {
        this.frutas.push(this.crearObjeto(dif, W));
      }
    }

    const perdidas = [];
    this.frutas = this.frutas.filter((f) => {
      f.y += f.vel * deltaSec;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.tipo === "ceniza" ? "#5c5856" : f.color;
      ctx.fill();
      if (f.tipo === "fruta") {
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.arc(f.x - f.r * 0.3, f.y - f.r * 0.3, f.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }

      const canX = Math.max(
        this.canastW / 2,
        Math.min(W - this.canastW / 2, this.canastX),
      );
      const cx = Math.max(
        canX - this.canastW / 2,
        Math.min(canX + this.canastW / 2, f.x),
      );
      const cy = H - 22;
      const dist = Math.sqrt((f.x - cx) ** 2 + (f.y - cy) ** 2);
      if (dist < f.r + 12) {
        if (f.tipo === "fruta") this.puntos += 10;
        else this.puntos = Math.max(0, this.puntos - 5);
        return false;
      }
      if (f.y > H + f.r + 12) {
        if (f.tipo === "fruta") perdidas.push(f);
        return false;
      }
      return true;
    });

    if (perdidas.length > 0) {
      this.vidas = Math.max(0, this.vidas - perdidas.length);
      if (this.vidas <= 0) {
        this.terminar();
        return;
      }
    }

    const canX = Math.max(
      this.canastW / 2,
      Math.min(W - this.canastW / 2, this.canastX),
    );
    ctx.fillStyle = "#d95f1b";
    ctx.beginPath();
    ctx.roundRect(canX - this.canastW / 2, H - 32, this.canastW, 18, 4);
    ctx.fill();
    ctx.fillStyle = "#e8a428";
    ctx.fillRect(canX - this.canastW / 2 + 4, H - 30, this.canastW - 8, 4);

    ctx.fillStyle = "#ece7df";
    ctx.font = "bold 11px 'IBM Plex Mono', monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`${this.puntos} pts`, 8, 8);
    ctx.fillStyle = "#e8a428";
    ctx.textAlign = "center";
    ctx.fillText(`Nv.${dif.nivel}`, W / 2, 8);

    for (let v = 0; v < this.vidas; v++) {
      ctx.beginPath();
      ctx.arc(W - 10 - v * 16, 14, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#d95f1b";
      ctx.fill();
    }

    const rec = Records.obtener("frutas");
    if (rec > 0) {
      ctx.fillStyle = "#4a4642";
      ctx.font = "9px 'IBM Plex Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(`REC:${rec}`, 8, H - 8);
    }
    this.frameId = requestAnimationFrame((ts) => this.loop(ts));
  }

  terminar() {
    if (!this.corriendo) return;
    this.corriendo = false;
    cancelAnimationFrame(this.frameId);
    this.canvas.removeEventListener("mousemove", this._onMouseMove);
    this.canvas.removeEventListener("touchmove", this._onTouch);
    const esRecord = Records.guardar("frutas", this.puntos);
    this.onTerminar(this.puntos, esRecord);
  }
}

// ==========================================
// MINI-JUEGO: ESQUIVA LA CENIZA (Balanceado)
// ==========================================
class MiniJuegoEsquivaCeniza {
  constructor(canvas, onTerminar) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onTerminar = onTerminar;
    this.piedras = [];
    this.px = canvas.width / 2;
    this.py = canvas.height - 30;
    this.puntos = 0;
    this.vidas = 3;
    this.corriendo = false;
    this.frameId = null;
    this.invulnerableMs = 0;
    this.elapsedMs = 0;
    this.lastTimestamp = null;
    this.ultimoSpawnMs = -1000;

    this._onKey = (e) => {
      const step = 24;
      if (e.key === "ArrowLeft") this.px = Math.max(15, this.px - step);
      if (e.key === "ArrowRight")
        this.px = Math.min(this.canvas.width - 15, this.px + step);
    };
    this._onTouch = (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      this.px = (e.touches[0].clientX - rect.left) * scaleX;
    };
  }
  getDificultad() {
    const segundos = this.elapsedMs / 1000;
    const progreso = Math.min(1, segundos / 95);
    const nivel = 1 + Math.min(8, Math.floor(segundos / 12));
    const spawnIntervalMs = Math.max(260, 1200 - segundos * 10);
    const velBase = 95 + progreso * 165;
    const velExtra = 40 + progreso * 105;
    const maxPiedras = Math.min(12, 2 + Math.floor(segundos / 14));
    const maxPorSpawn = segundos < 28 ? 1 : segundos < 55 ? 2 : 3;
    const deriva = 28 + progreso * 58;
    return {
      nivel,
      spawnIntervalMs,
      velBase,
      velExtra,
      maxPiedras,
      maxPorSpawn,
      deriva,
    };
  }
  crearPiedra(dif, W) {
    return {
      x: 16 + Math.random() * (W - 32),
      y: -10,
      r: 5 + Math.random() * 6,
      vel: dif.velBase + Math.random() * dif.velExtra,
      vx: (Math.random() - 0.5) * dif.deriva,
    };
  }

  iniciar() {
    this.piedras = [];
    this.puntos = 0;
    this.vidas = 3;
    this.corriendo = true;
    this.invulnerableMs = 0;
    this.elapsedMs = 0;
    this.lastTimestamp = null;
    this.ultimoSpawnMs = -1000;
    window.addEventListener("keydown", this._onKey);
    this.canvas.addEventListener("touchmove", this._onTouch, {
      passive: false,
    });
    this.frameId = requestAnimationFrame((ts) => this.loop(ts));
  }
  loop(timestamp) {
    if (!this.corriendo) return;
    if (this.lastTimestamp == null) this.lastTimestamp = timestamp;
    const deltaMs = Math.min(42, Math.max(16, timestamp - this.lastTimestamp));
    const deltaSec = deltaMs / 1000;
    this.lastTimestamp = timestamp;
    this.elapsedMs += deltaMs;
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f0f12";
    ctx.fillRect(0, 0, W, H);
    if (this.invulnerableMs > 0)
      this.invulnerableMs = Math.max(0, this.invulnerableMs - deltaMs);
    this.puntos = Math.floor(this.elapsedMs / 1000) * 5;

    const dif = this.getDificultad();

    if (
      this.elapsedMs - this.ultimoSpawnMs >= dif.spawnIntervalMs &&
      this.piedras.length < dif.maxPiedras
    ) {
      this.ultimoSpawnMs = this.elapsedMs;
      const libres = dif.maxPiedras - this.piedras.length;
      const cantidad = Math.min(
        libres,
        1 + Math.floor(Math.random() * dif.maxPorSpawn),
      );
      for (let i = 0; i < cantidad; i++) {
        this.piedras.push(this.crearPiedra(dif, W));
      }
    }

    this.piedras = this.piedras.filter((p) => {
      p.y += p.vel * deltaSec;
      p.x = Math.max(p.r, Math.min(W - p.r, p.x + p.vx * deltaSec));
      const tone = Math.max(80, 138 - dif.nivel * 6);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${tone},${tone - 4},${tone - 8})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fill();
      if (this.invulnerableMs <= 0) {
        const dx = p.x - this.px,
          dy = p.y - this.py;
        if (Math.sqrt(dx * dx + dy * dy) < p.r + 12) {
          this.vidas--;
          this.invulnerableMs = 1000;
          if (this.vidas <= 0) {
            this.terminar();
            return false;
          }
          return false;
        }
      }
      return p.y <= H + p.r + 8;
    });

    const alpha =
      this.invulnerableMs > 0
        ? Math.floor(this.invulnerableMs / 120) % 2 === 0
          ? 0.35
          : 1
        : 1;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(this.px, this.py, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#c8a030";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(this.px - 4, this.py - 4, 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = "#ece7df";
    ctx.font = "bold 11px 'IBM Plex Mono', monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`${this.puntos} pts`, 8, 8);
    ctx.fillStyle = "#e8a428";
    ctx.textAlign = "center";
    ctx.fillText(`Nv.${dif.nivel}`, W / 2, 8);

    for (let v = 0; v < this.vidas; v++) {
      ctx.beginPath();
      ctx.arc(W - 10 - v * 16, 14, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#d95f1b";
      ctx.fill();
    }

    const rec = Records.obtener("ceniza");
    if (rec > 0) {
      ctx.fillStyle = "#4a4642";
      ctx.font = "9px 'IBM Plex Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(`REC:${rec}`, 8, H - 8);
    }
    this.frameId = requestAnimationFrame((ts) => this.loop(ts));
  }

  terminar() {
    this.corriendo = false;
    cancelAnimationFrame(this.frameId);
    window.removeEventListener("keydown", this._onKey);
    this.canvas.removeEventListener("touchmove", this._onTouch);
    const esRecord = Records.guardar("ceniza", this.puntos);
    this.onTerminar(this.puntos, esRecord);
  }
}

// ==========================================
// MINI-JUEGO: MEMORIA FFF
// ==========================================
class MiniJuegoMemoriaFFF {
  constructor(container, onTerminar) {
    this.container = container;
    this.onTerminar = onTerminar;
    this.cartas = [];
    this.volteadas = [];
    this.parejas = 0;
    this.intentos = 0;
    this.bloqueado = false;
    this.emojis = ["🌸", "🍑", "🌺", "🍊", "🌻", "🫐", "🌷", "🍒"];
  }

  iniciar() {
    const pares = [...this.emojis, ...this.emojis];
    for (let i = pares.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pares[i], pares[j]] = [pares[j], pares[i]];
    }
    this.cartas = pares.map((emoji, i) => ({
      id: i,
      emoji,
      volteada: false,
      emparejada: false,
    }));
    this.volteadas = [];
    this.parejas = 0;
    this.intentos = 0;
    this.bloqueado = false;
    this.renderizar();
  }

  renderizar() {
    this.container.innerHTML = "";
    const grid = document.createElement("div");
    grid.style.cssText =
      "display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px;";

    this.cartas.forEach((carta) => {
      const btn = document.createElement("button");
      btn.style.cssText = `
        aspect-ratio:1;font-size:1.4rem;background:${carta.emparejada ? "#1c5c34" : carta.volteada ? "#202028" : "#18181f"};
        border:1px solid ${carta.emparejada ? "#2e8a50" : carta.volteada ? "#d95f1b" : "rgba(255,255,255,0.07)"};
        border-radius:4px;cursor:${carta.emparejada ? "default" : "pointer"};
        transition:all 0.2s;display:flex;align-items:center;justify-content:center;
      `;
      btn.textContent = carta.volteada || carta.emparejada ? carta.emoji : "?";
      btn.disabled = carta.emparejada || carta.volteada || this.bloqueado;
      btn.addEventListener("click", () => this.voltear(carta.id));
      grid.appendChild(btn);
    });

    const info = document.createElement("div");
    info.style.cssText =
      "font-family:'IBM Plex Mono',monospace;font-size:0.62rem;color:#7a746e;text-align:center;padding:6px;display:flex;justify-content:space-between;";
    const recVal = Records.obtener("memoria");
    info.innerHTML = `<span>PAREJAS: ${this.parejas}/8 · INTENTOS: ${this.intentos}</span>${recVal > 0 ? `<span style="color:#4a4642">REC:${recVal}</span>` : ""}`;
    this.container.appendChild(grid);
    this.container.appendChild(info);
  }

  voltear(id) {
    if (this.bloqueado) return;
    const carta = this.cartas[id];
    if (carta.volteada || carta.emparejada) return;
    carta.volteada = true;
    this.volteadas.push(id);
    if (this.volteadas.length === 2) {
      this.intentos++;
      this.bloqueado = true;
      this.renderizar();
      const [a, b] = this.volteadas.map((i) => this.cartas[i]);
      setTimeout(() => {
        if (a.emoji === b.emoji) {
          a.emparejada = b.emparejada = true;
          this.parejas++;
          if (this.parejas === 8) {
            this.renderizar();
            setTimeout(() => {
              const puntos = Math.max(10, 160 - this.intentos * 10);
              const esRecord = Records.guardar("memoria", puntos);
              this.onTerminar(puntos, esRecord);
            }, 600);
            return;
          }
        } else {
          a.volteada = b.volteada = false;
        }
        this.volteadas = [];
        this.bloqueado = false;
        this.renderizar();
      }, 450);
    } else {
      this.renderizar();
    }
  }
}

// ==========================================
// MINI-JUEGO: LANZA LAS ROSAS (Balanceado)
// ==========================================
class MiniJuegoLanzaRosas {
  constructor(canvas, onTerminar) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onTerminar = onTerminar;
    this.puntos = 0;
    this.tiempo = 35;
    this.duracion = 35;
    this.maxFallos = 3;
    this.fallos = 0;
    this.frame = 0;
    this.corriendo = false;
    this.frameId = null;
    this.proyectiles = [];
    this.canastos = [];
    this.particulas = [];
    this.elapsedMs = 0;
    this.lastTimestamp = null;
    this.ultimoSpawnMs = -1800;
    this.mouseX = canvas.width / 2;
    this.mouseY = canvas.height / 2;
    this.esTactil =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    this._onMove = (e) => {
      this.actualizarPuntero(e.clientX, e.clientY);
    };
    this._onTouch = (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.actualizarPuntero(touch.clientX, touch.clientY);
    };
    this._onClick = (e) => {
      this.actualizarPuntero(e.clientX, e.clientY);
      this.lanzar(this.mouseX, this.mouseY);
    };
    this._onTouchStart = (e) => {
      e.preventDefault();
      const touch = e.changedTouches[0];
      this.actualizarPuntero(touch.clientX, touch.clientY);
      this.lanzar(this.mouseX, this.mouseY);
    };
  }

  actualizarPuntero(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    this.mouseX = (clientX - rect.left) * scaleX;
    this.mouseY = (clientY - rect.top) * scaleY;
  }
  getDificultad() {
    const segundos = this.elapsedMs / 1000;
    const progreso = Math.min(1, segundos / this.duracion);
    const nivel = 1 + Math.min(9, Math.floor(segundos / 4));
    const vidaMs = Math.max(1400, Math.round(3600 - progreso * 2200));
    const spawnMs = Math.max(560, Math.round(1500 - progreso * 900));
    const velBase = 28 + progreso * 120;
    const velExtra = 16 + progreso * 86;
    const maxCanastos = Math.min(7, 2 + Math.floor(segundos / 8));
    return { nivel, vidaMs, spawnMs, velBase, velExtra, maxCanastos };
  }

  crearCanasto(dif, W, H) {
    const velocidad =
      (dif.velBase + Math.random() * dif.velExtra) * (Math.random() > 0.5 ? 1 : -1);
    return {
      x: 24 + Math.random() * (W - 48),
      y: 26 + Math.random() * Math.min(H * 0.35, 108),
      r: 18,
      vidaMs: dif.vidaMs,
      maxVidaMs: dif.vidaMs,
      hit: false,
      vx: velocidad,
    };
  }

  lanzar(tx, ty) {
    if (!this.corriendo) return;
    const W = this.canvas.width,
      H = this.canvas.height;
    const ox = W / 2,
      oy = H - 16;
    const dx = tx - ox,
      dy = ty - oy;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const velocidadRosa = this.esTactil ? 340 : 380;
    this.proyectiles.push({
      x: ox,
      y: oy,
      vx: (dx / len) * velocidadRosa,
      vy: (dy / len) * velocidadRosa,
      r: 6,
    });
  }

  iniciar() {
    this.puntos = 0;
    this.tiempo = this.duracion;
    this.fallos = 0;
    this.frame = 0;
    this.corriendo = true;
    this.proyectiles = [];
    this.canastos = [];
    this.particulas = [];
    this.elapsedMs = 0;
    this.lastTimestamp = null;
    this.ultimoSpawnMs = -1800;
    this.canvas.addEventListener("mousemove", this._onMove);
    this.canvas.addEventListener("touchmove", this._onTouch, {
      passive: false,
    });
    this.canvas.addEventListener("click", this._onClick);
    this.canvas.addEventListener("touchstart", this._onTouchStart, {
      passive: false,
    });
    this.frameId = requestAnimationFrame((ts) => this.loop(ts));
  }

  loop(timestamp) {
    if (!this.corriendo) return;
    if (this.lastTimestamp == null) this.lastTimestamp = timestamp;
    const deltaMs = Math.min(42, Math.max(16, timestamp - this.lastTimestamp));
    const deltaSec = deltaMs / 1000;
    this.lastTimestamp = timestamp;
    this.elapsedMs += deltaMs;
    this.tiempo = Math.max(0, Math.ceil(this.duracion - this.elapsedMs / 1000));
    this.frame++;
    const ctx = this.ctx;
    const W = this.canvas.width,
      H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f0f12";
    ctx.fillRect(0, 0, W, H);

    const dif = this.getDificultad();
    if (
      this.elapsedMs - this.ultimoSpawnMs >= dif.spawnMs &&
      this.canastos.length < dif.maxCanastos
    ) {
      this.ultimoSpawnMs = this.elapsedMs;
      this.canastos.push(this.crearCanasto(dif, W, H));
    }

    // Canastos
    const canastosActivos = [];
    for (const c of this.canastos) {
      c.vidaMs -= deltaMs;
      if (c.vx !== 0) {
        c.x += c.vx * deltaSec;
        if (c.x < c.r + 5 || c.x > W - c.r - 5) c.vx *= -1;
      }
      if (c.vidaMs <= 0) {
        if (!c.hit) {
          this.fallos++;
          if (this.fallos >= this.maxFallos) {
            this.terminar({ motivo: "fallos" });
            return;
          }
        }
        continue;
      }

      const alpha = c.vidaMs / c.maxVidaMs;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.hit
        ? `rgba(46,138,80,${alpha})`
        : `rgba(232,164,40,${alpha * 0.4})`;
      ctx.fill();
      ctx.strokeStyle = c.hit ? "#2e8a50" : `rgba(232,164,40,${alpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = "16px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🧺", c.x, c.y);
      canastosActivos.push(c);
    }
    this.canastos = canastosActivos;

    // Proyectiles
    this.proyectiles = this.proyectiles.filter((p) => {
      p.x += p.vx * deltaSec;
      p.y += p.vy * deltaSec;
      let golpeo = false;
      this.canastos.forEach((c) => {
        if (c.hit || golpeo) return;
        const dx = p.x - c.x,
          dy = p.y - c.y;
        if (Math.sqrt(dx * dx + dy * dy) < c.r + p.r) {
          c.hit = true;
          c.vidaMs = Math.min(c.vidaMs, 220);
          this.puntos += 10;
          for (let k = 0; k < 7; k++) {
            this.particulas.push({
              x: c.x,
              y: c.y,
              vx: (Math.random() - 0.5) * 3.5,
              vy: (Math.random() - 0.5) * 3.5,
              vida: 30,
            });
          }
          golpeo = true;
        }
      });
      if (golpeo) return false;
      if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) return false;
      ctx.font = "12px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🌹", p.x, p.y);
      return true;
    });

    // Partículas
    this.particulas = this.particulas.filter((pt) => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vida--;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(184,124,200,${pt.vida / 30})`;
      ctx.fill();
      return pt.vida > 0;
    });

    // Lanzador
    ctx.font = "18px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🌸", W / 2, H - 16);

    // Línea de mira
    const ox = W / 2,
      oy = H - 16;
    const dx = this.mouseX - ox,
      dy = this.mouseY - oy;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = "rgba(184,124,200,0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + (dx / len) * 44, oy + (dy / len) * 44);
    ctx.stroke();
    ctx.setLineDash([]);

    // HUD
    ctx.fillStyle = "#ece7df";
    ctx.font = "bold 11px 'IBM Plex Mono',monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`${this.puntos} pts`, 8, 8);
    ctx.fillStyle = "#e8a428";
    ctx.textAlign = "center";
    ctx.fillText(`Nv.${dif.nivel}`, W / 2, 8);
    ctx.fillStyle = this.tiempo <= 5 ? "#be2e26" : "#b87cc8";
    ctx.textAlign = "right";
    ctx.fillText(`${this.tiempo}s`, W - 8, 8);
    ctx.textAlign = "left";
    ctx.fillStyle = this.fallos >= this.maxFallos - 1 ? "#be2e26" : "#7a746e";
    ctx.fillText(`Escapados: ${this.fallos}/${this.maxFallos}`, 8, 24);

    const rec = Records.obtener("rosas");
    if (rec > 0) {
      ctx.fillStyle = "#4a4642";
      ctx.font = "9px 'IBM Plex Mono',monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(`REC:${rec}`, 8, H);
    }
    if (this.tiempo <= 0) {
      this.terminar();
      return;
    }
    this.frameId = requestAnimationFrame((ts) => this.loop(ts));
  }

  terminar(detalle = null) {
    if (!this.corriendo) return;
    this.corriendo = false;
    cancelAnimationFrame(this.frameId);
    this.canvas.removeEventListener("mousemove", this._onMove);
    this.canvas.removeEventListener("touchmove", this._onTouch);
    this.canvas.removeEventListener("click", this._onClick);
    this.canvas.removeEventListener("touchstart", this._onTouchStart);
    const esRecord = Records.guardar("rosas", this.puntos);
    this.onTerminar(this.puntos, esRecord, detalle);
  }
}

// ==========================================
// MINI-JUEGO: RECETA AMBATEÑA (Secuencia)
// ==========================================
class MiniJuegoSecuencia {
  constructor(container, onTerminar) {
    this.container = container;
    this.onTerminar = onTerminar;
    this.ingredientes = [
      { id: "pan", emoji: "🍞", nombre: "Pan Atocha", color: "#c8a030" },
      { id: "papa", emoji: "🥔", nombre: "Llapingacho", color: "#d95f1b" },
      { id: "gall", emoji: "🍗", nombre: "Gallina", color: "#2e8a50" },
      { id: "flor", emoji: "🌸", nombre: "Flor FFF", color: "#b87cc8" },
    ];
    this.secuencia = [];
    this.inputJugador = [];
    this.nivel = 1;
    this.puntos = 0;
    this.mostrando = false;
    this.terminado = false;
  }

  getDelay() {
    return Math.max(320, 750 - (this.nivel - 1) * 55);
  }

  iniciar() {
    this.secuencia = [];
    this.nivel = 1;
    this.puntos = 0;
    this.terminado = false;
    this.siguiente();
  }

  siguiente() {
    const rand =
      this.ingredientes[Math.floor(Math.random() * this.ingredientes.length)];
    this.secuencia.push(rand);
    this.inputJugador = [];
    this.renderizar(false);
    setTimeout(() => this.mostrarSecuencia(), 500);
  }

  mostrarSecuencia() {
    this.mostrando = true;
    this.renderizar(false, "OBSERVA...");
    let i = 0;
    const delay = this.getDelay();
    const paso = () => {
      if (i >= this.secuencia.length) {
        this.mostrando = false;
        this.renderizar(true, "¡TU TURNO!");
        return;
      }
      this.renderizar(false, null, i);
      i++;
      setTimeout(paso, delay);
    };
    setTimeout(paso, 350);
  }

  renderizar(interactivo, mensaje = null, destacado = null) {
    this.container.innerHTML = "";

    const header = document.createElement("div");
    header.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;padding:2px 0 6px;";
    const msgEl = document.createElement("div");
    msgEl.style.cssText =
      "font-family:'IBM Plex Mono',monospace;font-size:0.6rem;color:#e8a428;letter-spacing:0.08em;";
    msgEl.textContent = mensaje || `NIVEL ${this.nivel} · ${this.puntos} pts`;
    const recEl = document.createElement("div");
    const recVal = Records.obtener("secuencia");
    recEl.style.cssText =
      "font-family:'IBM Plex Mono',monospace;font-size:0.52rem;color:#4a4642;";
    recEl.textContent = recVal > 0 ? `REC:${recVal}` : "";
    header.appendChild(msgEl);
    header.appendChild(recEl);
    this.container.appendChild(header);

    const seqRow = document.createElement("div");
    seqRow.style.cssText =
      "display:flex;justify-content:center;gap:4px;margin-bottom:10px;flex-wrap:wrap;min-height:28px;";
    this.secuencia.forEach((ing, idx) => {
      const dot = document.createElement("div");
      const isHighlight = idx === destacado;
      dot.style.cssText = `width:24px;height:24px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:1rem;
        background:${isHighlight ? ing.color + "55" : "rgba(255,255,255,0.05)"};
        border:1px solid ${isHighlight ? ing.color : "rgba(255,255,255,0.08)"};
        transition:all 0.12s;box-shadow:${isHighlight ? "0 0 8px " + ing.color + "66" : "none"};`;
      dot.textContent = isHighlight ? ing.emoji : "·";
      seqRow.appendChild(dot);
    });
    this.container.appendChild(seqRow);

    const grid = document.createElement("div");
    grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:7px;";
    this.ingredientes.forEach((ing) => {
      const btn = document.createElement("button");
      btn.style.cssText = `
        padding:10px 6px;border-radius:4px;
        background:rgba(255,255,255,0.04);
        border:1px solid rgba(255,255,255,0.1);
        cursor:${interactivo ? "pointer" : "default"};
        display:flex;flex-direction:column;align-items:center;gap:3px;
        transition:all 0.14s; opacity:${interactivo ? "1" : "0.35"};
      `;
      btn.innerHTML = `<span style="font-size:1.4rem;line-height:1">${ing.emoji}</span><span style="font-family:'IBM Plex Mono',monospace;font-size:0.44rem;color:#7a746e;letter-spacing:0.07em">${ing.nombre}</span>`;
      btn.disabled = !interactivo;
      if (interactivo) {
        btn.addEventListener("click", () => this.presionar(ing, btn));
        btn.addEventListener("mouseover", () => {
          btn.style.borderColor = ing.color;
          btn.style.background = ing.color + "1a";
        });
        btn.addEventListener("mouseout", () => {
          btn.style.borderColor = "rgba(255,255,255,0.1)";
          btn.style.background = "rgba(255,255,255,0.04)";
        });
      }
      grid.appendChild(btn);
    });
    this.container.appendChild(grid);

    const prog = document.createElement("div");
    prog.style.cssText =
      "font-family:'IBM Plex Mono',monospace;font-size:0.5rem;color:#4a4642;text-align:center;padding:7px 0 0;";
    prog.textContent = interactivo
      ? `${this.inputJugador.length} / ${this.secuencia.length}`
      : "";
    this.container.appendChild(prog);
  }

  presionar(ing, btn) {
    if (this.mostrando || this.terminado) return;
    btn.style.background = ing.color + "33";
    btn.style.borderColor = ing.color;
    setTimeout(() => {
      btn.style.background = "rgba(255,255,255,0.04)";
      btn.style.borderColor = "rgba(255,255,255,0.1)";
    }, 180);

    this.inputJugador.push(ing);
    const idx = this.inputJugador.length - 1;

    if (ing.id !== this.secuencia[idx].id) {
      this.terminado = true;
      this.renderizar(false, "❌ ¡Error!");
      setTimeout(() => {
        const esRecord = Records.guardar("secuencia", this.puntos);
        this.onTerminar(this.puntos, esRecord);
      }, 900);
      return;
    }

    if (this.inputJugador.length === this.secuencia.length) {
      this.puntos += this.nivel * 15;
      this.nivel++;
      this.renderizar(false, "✓ ¡Correcto!");
      if (this.nivel > 10) {
        setTimeout(() => {
          const esRecord = Records.guardar("secuencia", this.puntos + 50);
          this.onTerminar(this.puntos + 50, esRecord);
        }, 700);
      } else {
        setTimeout(() => this.siguiente(), 750);
      }
    } else {
      this.renderizar(true);
    }
  }
}

// ==========================================
// CONTROLADOR DE UI (Observer Concreto)
// ==========================================
class ControladorUI {
  constructor(g) {
    this.g = g;
    this.g.suscribirUI(this);
    this.clicksMinga = 0;
    this.juegoActivo = null;
    this.initDOM();
    this.initEventos();
  }

  initDOM() {
    this.dom = {
      filoVal: document.getElementById("val-filo"),
      filoBar: document.getElementById("bar-filo"),
      filoCont: document.getElementById("status-filo"),
      lustreVal: document.getElementById("val-lustre"),
      lustreBar: document.getElementById("bar-lustre"),
      lustreCont: document.getElementById("status-lustre"),
      altivezVal: document.getElementById("val-altivez"),
      altivezBar: document.getElementById("bar-altivez"),
      altivezCont: document.getElementById("status-altivez"),
      espirituVal: document.getElementById("val-espiritu"),
      espirituBar: document.getElementById("bar-espiritu"),
      espirituCont: document.getElementById("status-espiritu"),
      etapa: document.getElementById("etapa-nombre"),
      edad: document.getElementById("edad-valor"),
      monedasVal: document.getElementById("val-monedas"),
      estado: document.getElementById("estado-nombre"),
      art: document.getElementById("personaje-art"),
      suciedadOverlay: document.getElementById("suciedad-overlay"),
      jabonAnim: document.getElementById("jabon-anim"),
      mensaje: document.getElementById("mensaje-estado"),
      menuComida: document.getElementById("menu-comida"),
      menuJuegos: document.getElementById("menu-juegos"),
      juegoPanel: document.getElementById("juego-panel"),
      accNormales: document.getElementById("acciones-normales"),
      secMinga: document.getElementById("seccion-minga"),
      mingaContador: document.getElementById("minga-contador"),
      mingaBarra: document.getElementById("minga-barra"),
      notificacion: document.getElementById("notificacion-evento"),
      screenFrame: document.querySelector(".screen-frame"),
    };
  }

  initEventos() {
    document.getElementById("btn-iniciar").addEventListener("click", () => {
      const modal = document.getElementById("modal-bienvenida");
      modal.classList.add("modal-cerrando");
      setTimeout(() => (modal.style.display = "none"), 350);
      relojGlobal.iniciar();
    });

    document.getElementById("btn-alimentar").addEventListener("click", () => {
      this.dom.menuComida.hidden = false;
    });
    document.getElementById("btn-cerrar-menu").addEventListener("click", () => {
      this.dom.menuComida.hidden = true;
    });

    document.querySelectorAll(".btn-comida").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const r = this.g.alimentar(e.currentTarget.dataset.alimento);
        if (!r?.ok) {
          if (r?.motivo === "monedas") {
            this.mostrarNotificacion(
              `Necesitas ${r.costo} 🪙 para ${r.nombre}.`,
              "economia",
            );
          }
          return;
        }
        this.dom.menuComida.hidden = true;
        this.animarPersonaje("anim-comer");
        this.mostrarNotificacion(`Compraste ${r.item.nombre} (-${r.item.costo} 🪙).`, "economia");
      });
    });

    document.getElementById("btn-jugar").addEventListener("click", () => {
      if (!this.g.estadoActual.reaccionarAInteraccion()) return;
      this.dom.menuJuegos.hidden = false;
    });
    document
      .getElementById("btn-cerrar-juegos")
      .addEventListener("click", () => {
        this.dom.menuJuegos.hidden = true;
      });

    document.querySelectorAll(".btn-juego-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const tipo = e.currentTarget.dataset.juego;
        this.dom.menuJuegos.hidden = true;
        this.lanzarJuego(tipo);
      });
    });

    document.getElementById("btn-lustrar").addEventListener("click", () => {
      const r = this.g.lustrar();
      if (!r?.ok) {
        if (r?.motivo === "monedas")
          this.mostrarNotificacion(
            `No alcanza: lustrar cuesta ${r.costo} 🪙.`,
            "economia",
          );
        return;
      }
      this.animarPersonaje("anim-lustrar");
      this.mostrarNotificacion(`Lustrado completo (-${r.costo} 🪙).`, "economia");
    });

    document.getElementById("btn-limpiar").addEventListener("click", () => {
      const r = this.g.limpiar();
      if (!r?.ok) {
        if (r?.motivo === "monedas")
          this.mostrarNotificacion(
            `No alcanza: limpiar cuesta ${r.costo} 🪙.`,
            "economia",
          );
        return;
      }
      this.animarPersonaje("anim-limpiar");
      this.animarJabon();
      this.mostrarNotificacion(`Baño completo (-${r.costo} 🪙).`, "economia");
    });

    document.getElementById("btn-minga").addEventListener("click", (e) => {
      this.clicksMinga++;
      this.dom.mingaContador.innerText = `${this.clicksMinga} / 10`;
      this.dom.mingaBarra.style.width = `${(this.clicksMinga / 10) * 100}%`;
      const btn = e.currentTarget;
      btn.classList.add("minga-vibrar");
      setTimeout(() => btn.classList.remove("minga-vibrar"), 180);
      if (this.clicksMinga >= 10) {
        this.g.mingaComunitaria();
        this.clicksMinga = 0;
        this.mostrarNotificacion(
          "El pueblo ambateño lo ha salvado. ¡Siempre se vuelve a florecer!",
          "resiliencia",
        );
      }
    });

    document.addEventListener("eventoCeniza", () => {
      const msg =
        this.g.espiritu_fff > 70
          ? "¡Ceniza del Tungurahua! El espíritu FFF amortigua el golpe."
          : "¡Cae ceniza del Tungurahua!";
      this.mostrarNotificacion(msg, "ceniza");
      this.g.recibirCeniza();
      this.emitirParticulas("ceniza", 14);
    });
    document.addEventListener("eventoTemblor", () => {
      this.mostrarNotificacion(
        "¡Temblor en Ambato! La altivez tambalea.",
        "temblor",
      );
      this.g.recibirTemblor();
    });
    document.addEventListener("eventoFFF", () => {
      this.mostrarNotificacion(
        "¡La Fiesta de las Flores y Frutas llega! Ambato florece.",
        "fff",
      );
      this.g.recibirFFF();
      this.emitirParticulas("petalo", 10);
    });
    document.addEventListener("eventoNotificacion", (e) => {
      this.mostrarNotificacion(e.detail.msj, e.detail.tipo);
    });

    document.addEventListener("eventoEvolucion", (e) => {
      this.aplicarSkin(e.detail.etapa);
      this.aplicarBgEtapa(e.detail.etapa);
      this.animarPersonaje("anim-evolucion");
      this.emitirParticulas("petalo", 50);
    });

    relojGlobal.suscribir((ticks) => {
      this.dom.edad.innerText = String(ticks).padStart(3, "0");
    });
  }

  animarPersonaje(claseCSS) {
    const art = this.dom.art;
    art.classList.remove(claseCSS);
    void art.offsetWidth;
    art.classList.add(claseCSS);
    setTimeout(() => art.classList.remove(claseCSS), 1200);
  }

  animarJabon() {
    const jabon = this.dom.jabonAnim;
    if (!jabon) return;
    jabon.classList.remove("jabon-activo");
    void jabon.offsetWidth;
    jabon.classList.add("jabon-activo");
    setTimeout(() => jabon.classList.remove("jabon-activo"), 900);
  }

  lanzarJuego(tipo) {
    const panel = this.dom.juegoPanel;
    panel.hidden = false;

    const titulo = panel.querySelector("#juego-titulo");
    const area = panel.querySelector("#juego-area");
    const btnCerrar = panel.querySelector("#btn-cerrar-juego");
    const resultado = panel.querySelector("#juego-resultado");
    resultado.hidden = true;
    area.innerHTML = "";
    btnCerrar.hidden = true;

    relojGlobal.detener();
    const esMovil =
      window.matchMedia("(max-width: 768px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    const anchoDisponible = Math.max(
      280,
      Math.min(460, window.innerWidth - (esMovil ? 36 : 120)),
    );
    const canvasW = Math.round(anchoDisponible);
    const canvasH = Math.round(canvasW * 0.7);

    const onTerminar = (puntos, esRecord = false, detalle = null) => {
      this.juegoActivo = null;
      const premio = this.g.recompensarJuego(puntos, esRecord);
      resultado.hidden = false;
      const recTag = esRecord
        ? `<div class="resultado-record">🏆 ¡NUEVO RÉCORD!</div>`
        : "";
      const mensajeResultado =
        detalle?.motivo === "fallos"
          ? "Se escaparon 3 canastos sin disparar. ¡Vuelve a intentarlo!"
          : puntos >= 80
            ? "¡Ambato florece contigo!"
            : puntos >= 40
              ? "Buen esfuerzo, guaytambo."
              : "La práctica hace al maestro.";
      resultado.innerHTML = `
        ${recTag}
        <div class="resultado-puntaje">${puntos} <span>pts</span></div>
        <p class="resultado-desc">Recompensa: +${premio.total} 🪙</p>
        <p class="resultado-desc">${mensajeResultado}</p>
      `;
      btnCerrar.hidden = false;
      if (puntos > 0) this.animarPersonaje("anim-jugar");
      if (premio.total > 0)
        this.mostrarNotificacion(`Ganaste ${premio.total} 🪙 en la plaza.`, "economia");
    };

    btnCerrar.onclick = () => {
      if (this.juegoActivo && typeof this.juegoActivo.terminar === "function") {
        this.juegoActivo.corriendo = false;
        if (this.juegoActivo.frameId)
          cancelAnimationFrame(this.juegoActivo.frameId);
        if (this.juegoActivo.timerInterval)
          clearInterval(this.juegoActivo.timerInterval);
        this.juegoActivo = null;
      }
      panel.hidden = true;
      relojGlobal.iniciar();
    };

    if (tipo === "frutas") {
      titulo.textContent = "ATRAPA LAS FRUTAS";
      const canvas = document.createElement("canvas");
      canvas.width = canvasW;
      canvas.height = canvasH;
      canvas.style.cssText = `width:100%;border-radius:4px;touch-action:none;${esMovil ? "" : "cursor:none;"}`;
      area.appendChild(canvas);
      this.juegoActivo = new MiniJuegoAtrapaFrutas(canvas, onTerminar);
      setTimeout(() => this.juegoActivo.iniciar(), 100);
    } else if (tipo === "ceniza") {
      titulo.textContent = "ESQUIVA LA CENIZA";
      const instruccion = document.createElement("p");
      instruccion.style.cssText =
        "font-family:'IBM Plex Mono',monospace;font-size:0.55rem;color:#7a746e;text-align:center;margin-bottom:6px;";
      instruccion.textContent = esMovil
        ? "Desliza para moverte · 3 vidas"
        : "← → o toca para mover · 3 vidas";
      area.appendChild(instruccion);
      const canvas = document.createElement("canvas");
      canvas.width = canvasW;
      canvas.height = canvasH;
      canvas.style.cssText = "width:100%;border-radius:4px;touch-action:none;";
      area.appendChild(canvas);
      this.juegoActivo = new MiniJuegoEsquivaCeniza(canvas, onTerminar);
      setTimeout(() => this.juegoActivo.iniciar(), 100);
    } else if (tipo === "memoria") {
      titulo.textContent = "MEMORIA FFF";
      const instruccion = document.createElement("p");
      instruccion.style.cssText =
        "font-family:'IBM Plex Mono',monospace;font-size:0.55rem;color:#7a746e;text-align:center;margin-bottom:6px;";
      instruccion.textContent = "Encuentra las 8 parejas";
      area.appendChild(instruccion);
      this.juegoActivo = new MiniJuegoMemoriaFFF(area, onTerminar);
      this.juegoActivo.iniciar();
    } else if (tipo === "rosas") {
      titulo.textContent = "LANZA LAS ROSAS";
      const instruccion = document.createElement("p");
      instruccion.style.cssText =
        "font-family:'IBM Plex Mono',monospace;font-size:0.55rem;color:#7a746e;text-align:center;margin-bottom:6px;";
      instruccion.textContent = "Toca o haz clic para lanzar · pierdes al escapar 3 canastos";
      area.appendChild(instruccion);
      const canvas = document.createElement("canvas");
      canvas.width = canvasW;
      canvas.height = canvasH;
      canvas.style.cssText = `width:100%;border-radius:4px;touch-action:none;${esMovil ? "" : "cursor:crosshair;"}`;
      area.appendChild(canvas);
      this.juegoActivo = new MiniJuegoLanzaRosas(canvas, onTerminar);
      setTimeout(() => this.juegoActivo.iniciar(), 100);
    } else if (tipo === "secuencia") {
      titulo.textContent = "RECETA AMBATEÑA";
      const instruccion = document.createElement("p");
      instruccion.style.cssText =
        "font-family:'IBM Plex Mono',monospace;font-size:0.55rem;color:#7a746e;text-align:center;margin-bottom:6px;";
      instruccion.textContent = "Repite la secuencia de ingredientes";
      area.appendChild(instruccion);
      this.juegoActivo = new MiniJuegoSecuencia(area, onTerminar);
      this.juegoActivo.iniciar();
    }
  }

  aplicarSkin(etapa) {
    document
      .querySelectorAll(".skin-svg")
      .forEach((el) => {
        el.classList.remove("skin-visible", "skin-hidden");
        el.classList.add("skin-hidden");
      });
    const skinEl = document.getElementById(etapa.skinId);
    if (skinEl) {
      skinEl.classList.remove("skin-hidden");
      skinEl.classList.add("skin-visible");
    }
    const aura = document.getElementById("personaje-aura");
    if (aura)
      aura.style.background = `radial-gradient(circle, ${etapa.auraColor} 0%, transparent 65%)`;
  }

  aplicarBgEtapa(etapa) {
    const frame = this.dom.screenFrame;
    if (!frame) return;
    frame.className = frame.className.replace(/bg-etapa-\w+/g, "").trim();
    frame.classList.add(etapa.bgClass);
  }

  actualizar(g) {
    this.actualizarBarra(
      this.dom.filoVal,
      this.dom.filoBar,
      this.dom.filoCont,
      g.filo,
    );
    this.actualizarBarra(
      this.dom.lustreVal,
      this.dom.lustreBar,
      this.dom.lustreCont,
      g.lustre,
    );
    this.actualizarBarra(
      this.dom.altivezVal,
      this.dom.altivezBar,
      this.dom.altivezCont,
      g.altivez,
    );
    this.actualizarBarra(
      this.dom.espirituVal,
      this.dom.espirituBar,
      this.dom.espirituCont,
      g.espiritu_fff,
    );
    this.dom.monedasVal.innerText = String(g.monedas).padStart(3, "0");

    const etapa = g.estrategiaEvolucion.obtenerDatos();
    this.dom.etapa.innerText = etapa.nombre;

    const claseCSS = g.estadoActual.obtenerClaseCSS();
    this.dom.art.className = `personaje-art ${claseCSS}`;
    this.dom.estado.className = `info-valor info-estado ${claseCSS}`;
    this.dom.estado.innerText = g.estadoActual.obtenerNombre();
    this.dom.mensaje.innerText = this.obtenerMensaje(g);

    const pasmado = g.estadoActual.obtenerNombre() === "PASMADO CRÍTICO";
    this.dom.accNormales.classList.toggle("acciones-bloqueadas", pasmado);
    this.dom.suciedadOverlay.classList.toggle("visible", g.estaSucio() && !pasmado);
    this.dom.secMinga.hidden = !pasmado;
    if (pasmado) {
      this.dom.menuComida.hidden = true;
      this.dom.menuJuegos.hidden = true;
    } else {
      this.dom.mingaBarra.style.width = "0%";
      this.dom.mingaContador.innerText = "0 / 10";
      this.clicksMinga = 0;
    }
  }

  actualizarBarra(valDOM, barDOM, contDOM, valor) {
    valDOM.innerText = valor;
    barDOM.style.width = `${valor}%`;
    contDOM.className = "status-item";
    if (valor <= 20) contDOM.classList.add("nivel-critico");
    else if (valor <= 50) contDOM.classList.add("nivel-bajo");
    else if (valor <= 80) contDOM.classList.add("nivel-medio");
    else contDOM.classList.add("nivel-alto");
  }

  obtenerMensaje(g) {
    const estado = g.estadoActual.obtenerNombre();
    if (estado === "PASMADO CRÍTICO") return "La ceniza lo cubre todo...";
    if (estado === "CON FILO") return "¡Necesito comer ya!";
    if (g.estaSucio()) return "Estoy sucio... pásame un jabón.";
    if (g.monedas <= 3) return "Vamos a jugar para ganar monedas.";
    const etapa = g.estrategiaEvolucion.obtenerDatos().id;
    if (etapa === "chanejo")
      return g.filo > 70
        ? "Soy el rebelde de Ambato."
        : "Andaba en malos pasos...";
    if (etapa === "ilustre") return "Soy el orgullo de Tungurahua.";
    if (g.espiritu_fff < 25) return "Extraño las flores de Ambato.";
    if (g.filo > 80 && g.lustre > 80 && g.espiritu_fff > 70)
      return "¡Ambato siempre florece!";
    if (g.altivez > 85) return "Soy un Guaytambo ilustre.";
    if (g.lustre < 40) return "Me siento un poco opaco.";
    return "Estoy bien.";
  }

  mostrarNotificacion(texto, tipo = "exito") {
    const noti = this.dom.notificacion;
    document.getElementById("notificacion-texto").innerText = texto;
    noti.className = `notificacion notificacion-${tipo} visible`;
    setTimeout(() => noti.classList.remove("visible"), 3200);
  }

  emitirParticulas(tipo, cantidad) {
    const container = document.getElementById("ash-particles");
    container.innerHTML = "";
    for (let i = 0; i < cantidad; i++) {
      const el = document.createElement("div");
      el.className =
        tipo === "ceniza" ? "particula-ceniza" : "particula-petalo";
      const size = 2 + Math.random() * 4;
      el.style.cssText = `
        left: ${5 + Math.random() * 90}%;
        width: ${size}px; height: ${size}px;
        animation-delay: ${(Math.random() * 1.2).toFixed(2)}s;
      `;
      container.appendChild(el);
    }
    setTimeout(() => (container.innerHTML = ""), 4500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const miGuaytambo = new Guaytamgotchi();
  const ui = new ControladorUI(miGuaytambo);
  ui.actualizar(miGuaytambo);
  const etapaInicial = miGuaytambo.estrategiaEvolucion.obtenerDatos();
  ui.aplicarSkin(etapaInicial);
});
