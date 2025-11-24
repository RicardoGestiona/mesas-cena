// Datos de 400 comensales siguiendo convención MECE
// Mutuamente Excluyentes: cada persona aparece una sola vez
// Colectivamente Exhaustivos: todos los 400 comensales están incluidos

export interface Comensal {
  id: number;
  nombre: string;
  email: string;
}

// Generador de nombres para 400 comensales únicos
const nombres = [
  'María', 'Carlos', 'Ana', 'José', 'Laura', 'Pedro', 'Carmen', 'Antonio',
  'Isabel', 'Manuel', 'Rosa', 'Francisco', 'Lucía', 'David', 'Elena', 'Juan',
  'Patricia', 'Miguel', 'Sofía', 'Javier', 'Marta', 'Fernando', 'Paula', 'Luis',
  'Cristina', 'Sergio', 'Raquel', 'Pablo', 'Sara', 'Alejandro', 'Natalia', 'Daniel',
  'Eva', 'Roberto', 'Clara', 'Alberto', 'Irene', 'Diego', 'Alba', 'Andrés'
];

const apellidos = [
  'García', 'Rodríguez', 'Martínez', 'López', 'González', 'Hernández', 'Pérez',
  'Sánchez', 'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Reyes',
  'Morales', 'Cruz', 'Ortiz', 'Gutiérrez', 'Chávez', 'Ramos', 'Vargas', 'Castillo',
  'Jiménez', 'Moreno', 'Romero', 'Herrera', 'Medina', 'Aguilar', 'Vega', 'Castro',
  'Mendoza', 'Ruiz', 'Fernández', 'Alvarez', 'Suárez', 'Navarro', 'Domínguez',
  'Molina', 'Delgado'
];

// Función para remover acentos
function removeAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Generar 400 comensales únicos
export const comensales: Comensal[] = [];

for (let i = 0; i < 400; i++) {
  const nombreIdx = i % nombres.length;
  const apellidoIdx = Math.floor(i / nombres.length) % apellidos.length;
  const sufijo = Math.floor(i / (nombres.length * apellidos.length));

  const nombreCompleto = sufijo > 0
    ? `${nombres[nombreIdx]} ${apellidos[apellidoIdx]} ${sufijo + 1}`
    : `${nombres[nombreIdx]} ${apellidos[apellidoIdx]}`;

  const nombreSinAcentos = removeAccents(nombres[nombreIdx]).toLowerCase();
  const apellidoSinAcentos = removeAccents(apellidos[apellidoIdx]).toLowerCase();
  const emailBase = `${nombreSinAcentos}.${apellidoSinAcentos}${sufijo > 0 ? sufijo + 1 : ''}`;

  comensales.push({
    id: i + 1,
    nombre: nombreCompleto,
    email: `${emailBase}@email.com`
  });
}

// Mesas: 40 mesas de 10 personas cada una
export const TOTAL_MESAS = 40;
export const PERSONAS_POR_MESA = 10;
