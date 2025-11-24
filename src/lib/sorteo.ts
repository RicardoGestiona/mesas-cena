import { comensales, Comensal, TOTAL_MESAS, PERSONAS_POR_MESA } from './comensales';

export interface Asignacion {
  comensal: Comensal;
  mesa: number;
  silla: number;
}

export interface AsignacionCompleta {
  asignacion: Asignacion;
  companeros: Comensal[];
}

// Algoritmo Fisher-Yates para mezclar array
function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Semilla fija para reproducibilidad (usar fecha del evento)
function seededRandom(seed: number): () => number {
  return function() {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
}

// Generar asignaciones con semilla fija para que todos vean lo mismo
const SEED = 20241215; // Fecha del evento como semilla
const random = seededRandom(SEED);

function seededShuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generar todas las asignaciones una vez
const comensalesMezclados = seededShuffle(comensales);

export const asignaciones: Asignacion[] = comensalesMezclados.map((comensal, index) => ({
  comensal,
  mesa: Math.floor(index / PERSONAS_POR_MESA) + 1,
  silla: (index % PERSONAS_POR_MESA) + 1
}));

// Buscar asignación por email
export function buscarPorEmail(email: string): AsignacionCompleta | null {
  const asignacion = asignaciones.find(
    a => a.comensal.email.toLowerCase() === email.toLowerCase()
  );

  if (!asignacion) return null;

  const companeros = asignaciones
    .filter(a => a.mesa === asignacion.mesa && a.comensal.id !== asignacion.comensal.id)
    .map(a => a.comensal);

  return { asignacion, companeros };
}

// Buscar por nombre y email
export function buscarPorNombreYEmail(nombre: string, email: string): AsignacionCompleta | null {
  const asignacion = asignaciones.find(
    a => a.comensal.email.toLowerCase() === email.toLowerCase() &&
         a.comensal.nombre.toLowerCase().includes(nombre.toLowerCase())
  );

  if (!asignacion) return null;

  const companeros = asignaciones
    .filter(a => a.mesa === asignacion.mesa && a.comensal.id !== asignacion.comensal.id)
    .map(a => a.comensal);

  return { asignacion, companeros };
}

// Obtener todos los de una mesa
export function obtenerMesa(numeroMesa: number): Asignacion[] {
  return asignaciones.filter(a => a.mesa === numeroMesa);
}
